import os
import json
import uuid
import chromadb
import google.generativeai as genai
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv

# Load environment variables (Make sure you rename .env.example to .env and add your key)
load_dotenv()

# Set cache directories to D: drive due to C: drive space constraints
os.environ['SENTENCE_TRANSFORMERS_HOME'] = 'D:\\hf_cache'
os.environ['TRANSFORMERS_CACHE'] = 'D:\\hf_cache'
os.environ['TEMP'] = 'D:\\pip_temp'
os.environ['TMP'] = 'D:\\pip_temp'

# Load local embedding model
print("Loading local embedding model (SentenceTransformer)...")
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

def get_embedding(text):
    return embedding_model.encode(text).tolist()

def main():
    api_key = os.environ.get("GOOGLE_API_KEY")
    if not api_key or api_key == "your_gemini_api_key_here":
        print("ERROR: Please set a valid GOOGLE_API_KEY in your .env file!")
        return

    # Configure Gemini
    genai.configure(api_key=api_key)

    # Configure Gemini (not strictly needed, but kept for script robustness)
    genai.configure(api_key=api_key)

    base_dir = os.path.dirname(os.path.abspath(__file__))
    processed_dir = os.path.join(base_dir, "processed_data")
    db_path = os.path.join(base_dir, "chroma_db")

    if not os.path.exists(processed_dir):
        print(f"Error: Could not find parsed chunks at {processed_dir}")
        return

    # Initialize ChromaDB Persistent Client
    print("Initializing ChromaDB connection...")
    client = chromadb.PersistentClient(path=db_path)
    # Create or get the collection
    collection = client.get_or_create_collection(name="cusat_knowledge")

    json_files = [f for f in os.listdir(processed_dir) if f.endswith(".json")]
    print(f"Found {len(json_files)} files to index: {json_files}")

    for target_file in json_files:
        data_path = os.path.join(processed_dir, target_file)
        
        # Load JSON chunks
        print(f"\nLoading extracted text chunks from {target_file}...")
        with open(data_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            
        chunks = data["chunks"]
        source_name = data["source"]
        print(f"Loaded {len(chunks)} chunks from {source_name}.")

        # BATCHING
        batch_size = 50
        total_batches = (len(chunks) + batch_size - 1) // batch_size
        
        print("Starting the indexing process...")

        for i in range(0, len(chunks), batch_size):
            batch = chunks[i:i + batch_size]
            
            # UNIQUE DETERMINISTIC ID GENERATION & METADATA
            ids = [f"{source_name}_chunk_{i+j}" for j in range(len(batch))]
            metadatas = [{"source": source_name, "chunk_index": i+j} for j in range(len(batch))]
            
            # Get embeddings offline locally
            batch_embeddings = []
            for text in batch:
                embedding = get_embedding(text)
                batch_embeddings.append(embedding)

            # Insert into ChromaDB
            collection.add(
                documents=batch,
                embeddings=batch_embeddings,
                metadatas=metadatas,
                ids=ids
            )
            
            print(f"  -> Indexed batch {i//batch_size + 1}/{total_batches} for {source_name}")

    print("\nSUCCESS! Vector indexing for all files completed locally. No limits hit.")

if __name__ == "__main__":
    main()
