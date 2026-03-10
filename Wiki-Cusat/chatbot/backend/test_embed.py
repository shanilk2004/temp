import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
api_key = os.environ.get("GOOGLE_API_KEY")
genai.configure(api_key=api_key)

try:
    response = genai.embed_content(
        model="models/gemini-embedding-001",
        content="test",
        task_type="retrieval_query"
    )
    print("Success:", response['embedding'][:5])
except Exception as e:
    print(f"Embedding error: {e}")
