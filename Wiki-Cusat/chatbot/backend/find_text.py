import chromadb
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(base_dir, "chroma_db")

client = chromadb.PersistentClient(path=db_path)
collection = client.get_or_create_collection(name="cusat_knowledge")

# Search for the string SecDefender
results = collection.get()
found = False
for i, doc in enumerate(results['documents']):
    if "SecDefender" in doc:
        print(f"Found SecDefender in doc index {i}")
        print(doc[:200])
        found = True
        break

if not found:
    print("SecDefender NOT found in any document in ChromaDB")
