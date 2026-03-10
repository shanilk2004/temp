from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import chromadb
import google.generativeai as genai
import time
from functools import lru_cache
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv

load_dotenv()

# Set cache directories to D: drive due to C: drive space constraints
os.environ['SENTENCE_TRANSFORMERS_HOME'] = 'D:\\hf_cache'
os.environ['TRANSFORMERS_CACHE'] = 'D:\\hf_cache'
os.environ['TEMP'] = 'D:\\pip_temp'
os.environ['TMP'] = 'D:\\pip_temp'

app = FastAPI(title="CUSAT Chatbot API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

# Config Gemini
api_key = os.environ.get("GOOGLE_API_KEY")
if api_key and api_key != "your_gemini_api_key_here":
    print(f"Configuring Gemini with API Key starting with: {api_key[:4]}...")
    genai.configure(api_key=api_key)

# Database path
base_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(base_dir, "chroma_db")

# Create a generation model instance
generation_model = None
if api_key and api_key != "your_gemini_api_key_here":
    generation_model = genai.GenerativeModel("gemini-1.5-flash")

# Load local embedding model
print("Loading local embedding model (SentenceTransformer)... Starting...")
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
print("Embedding model loaded. SUCCESS.")

# Initialize ChromaDB client ONCE at startup (not per-request)
print("Initializing ChromaDB client... PATH:", db_path)
chroma_client = chromadb.PersistentClient(path=db_path)
print("ChromaDB client created. Fetching collection...")
chroma_collection = chroma_client.get_or_create_collection(name="cusat_knowledge")
print(f"ChromaDB ready. Collection size: {chroma_collection.count()} documents.")

def get_query_embedding(text):
    try:
        embedding = embedding_model.encode(text).tolist()
        return embedding, None
    except Exception as e:
        print(f"Embedding error: {str(e)}")
        return None, str(e)

@app.get("/")
async def root():
    return {"message": "CUSAT Chatbot API is running"}

from supabase import create_client, Client
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from email_validator import validate_email, EmailNotValidError

# Supabase Config
supabase_url = os.environ.get("SUPABASE_URL")
supabase_key = os.environ.get("SUPABASE_ANON_KEY")
supabase: Client = create_client(supabase_url, supabase_key)

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    # Role specific data
    student_id: Optional[str] = None
    dept: Optional[str] = None
    branch: Optional[str] = None
    semester: Optional[int] = None
    clubs: Optional[List[str]] = []
    grad_year: Optional[int] = None
    teacher_id: Optional[str] = None
    specialization: Optional[str] = None
    qualification: Optional[str] = None
    papers: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

def get_document_embedding(text):
    try:
        # Generate embedding locally
        embedding = embedding_model.encode(text).tolist()
        return embedding
    except Exception as e:
        print(f"Embedding error: {e}")
        return None

def index_user_profile(user_id, data: SignupRequest):
    try:
        # Create a searchable text chunk based on the role
        if data.role in ['student', 'alumnus']:
            clubs_list = data.clubs if data.clubs is not None else []
            profile_text = f"User Profile: {data.name} is a {data.role} in the {data.dept} department, branch {data.branch}. Semester: {data.semester}. Graduation Year: {data.grad_year}. Clubs: {', '.join(clubs_list) if clubs_list else 'None'}. LinkedIn: {data.linkedin_url or 'N/A'}. GitHub: {data.github_url or 'N/A'}."
        elif data.role == 'teacher':
            profile_text = f"User Profile: {data.name} is a {data.role} in the {data.dept} department. Specialization: {data.specialization}. Qualification: {data.qualification}. Research: {data.papers or 'N/A'}. LinkedIn: {data.linkedin_url or 'N/A'}. GitHub: {data.github_url or 'N/A'}."
        else:
            profile_text = f"User Profile: {data.name} is an {data.role}. LinkedIn: {data.linkedin_url or 'N/A'}."

        embedding = get_document_embedding(profile_text)
        if embedding:
            chroma_collection.upsert(
                documents=[profile_text],
                embeddings=[embedding],
                metadatas=[{"type": "user_profile", "user_id": user_id, "role": data.role, "name": data.name}],
                ids=[f"user_{user_id}_{data.role}"]
            )
            print(f"Indexed user profile for {data.name}")
    except Exception as e:
        print(f"Failed to index user profile: {e}")

@app.post("/auth/signup")
async def signup(request: SignupRequest):
    try:
        # Check if email is actually "real" (deliverable domain)
        try:
            # check_deliverability=True verifies the domain has MX records
            validate_email(request.email, check_deliverability=True)
        except EmailNotValidError as e:
            raise HTTPException(status_code=400, detail=f"Invalid or non-existent email address: {str(e)}")

        # 1. Create User in Supabase Auth
        res = supabase.auth.sign_up({
            "email": request.email,
            "password": request.password,
            "options": {
                "data": {
                    "full_name": request.name
                }
            }
        })
        
        if not res.user:
            raise HTTPException(status_code=400, detail="Signup failed")
        
        user_id = res.user.id
        
        # 2. Add to profile_users table
        profile_data = {
            "id": user_id,
            "name": request.name,
            "role": request.role,
            "linkedin_url": request.linkedin_url,
            "github_url": request.github_url
        }
        supabase.table("profile_users").insert(profile_data).execute()
        
        # 3. Add to role-specific tables
        if request.role in ['student', 'alumnus']:
            detail_data = {
                "id": user_id,
                "student_id": request.student_id,
                "department": request.dept,
                "branch": request.branch,
                "semester": request.semester,
                "graduation_year": request.grad_year,
                "clubs": request.clubs
            }
            supabase.table("student_details").insert(detail_data).execute()
        elif request.role == 'teacher':
            detail_data = {
                "id": user_id,
                "employee_id": request.teacher_id,
                "department": request.dept,
                "specialization": request.specialization,
                "qualification": request.qualification,
                "research_papers": request.papers
            }
            supabase.table("teacher_details").insert(detail_data).execute()

        # 4. Automagically index into Vector DB for AI awareness
        index_user_profile(user_id, request)
            
        return {"message": "User registered successfully", "user_id": user_id}
        
    except Exception as e:
        print(f"Signup error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/auth/login")
async def login(request: LoginRequest):
    try:
        res = supabase.auth.sign_in_with_password({
            "email": request.email,
            "password": request.password
        })
        return {"session": res.session, "user": res.user}
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid credentials")

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    print(f"Received chat request: {request.message}")
    if not api_key:
        raise HTTPException(status_code=500, detail="Gemini API Key missing")
        
    user_query = request.message
    
    # 1. Embed query to search Vector DB
    print("Embedding query...")
    query_embedding, embed_err = get_query_embedding(user_query)
    
    if not query_embedding:
        print("Embedding failed.")
        err_msg = embed_err or "Unknown error"
        return {"reply": f"Unfortunately, the AI API is currently overloaded or out of quota. Please try again later. Details: {err_msg}"}
    
    # 2. Search Vector DB using global client
    print("Searching ChromaDB...")
    try:
        results = chroma_collection.query(
            query_embeddings=[query_embedding],
            n_results=10  # Get top 10 most relevant chunks
        )
        
        # Extract passages matching the query
        context_passages = []
        if results and 'documents' in results and len(results['documents']) > 0:
            context_passages = results['documents'][0]
            if 'distances' in results:
                distances = results['distances'][0]
                print(f"Distances: {distances}")
            
        context_text = "\n\n---\n\n".join(context_passages)
        print(f"Found {len(context_passages)} context chunks.")
        print(f"CONTEXT PREVIEW: {context_text[:500]}...")
    except Exception as e:
        print(f"ChromaDB error: {e}")
        context_text = ""
    
    # 3. Create prompt
    prompt = f"""
You are the 'Ultimate CUSAT Guide', a knowledgeable and helpful intelligent assistant for Cochin University of Science and Technology (CUSAT).
You have been provided with the following context from CUSAT's official prospectus and documents.

Context:
{context_text}

User Question: {user_query}

Instructions:
1. Answer the user's question accurately using ONLY the information provided in the context.
2. If the user asks for help with networking or finding project partners/professors, acknowledge that we are currently building the project registry, but provide any relevant info if found in the context.
3. If the answer is not in the context, politely inform the user that you don't have that specific information yet and they might want to check the official website if it's very specific.
4. Keep the response friendly, highly readable, and well-structured using Markdown formatting.
"""
    
    # 4. Generate Response
    print("Generating response from Gemini...")
    reply = ""
    for attempt in range(3):
        try:
            if not generation_model:
                print("Generation model not initialized.")
                return {"reply": "AI generation model is not initialized. Please ensure GOOGLE_API_KEY is correct in your .env and restart the server."}
                
            response = generation_model.generate_content(prompt)
            reply = response.text
            print("Response generated successfully.")
            break
        except Exception as e:
            err_str = str(e).lower()
            if ("quota" in err_str or "429" in err_str or "too many requests" in err_str) and attempt < 2:
                wait_time = 2 ** (attempt + 1)
                print(f"Generation rate limit hit. Retrying in {wait_time}s...")
                time.sleep(wait_time)
                continue
            print(f"Generation error: {e}")
            reply = f"Sorry, I encountered an error while generating the response: {str(e)}"
            break
        
    return {"reply": reply}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
