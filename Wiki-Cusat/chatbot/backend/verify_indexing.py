import chromadb
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(base_dir, "chroma_db")

client = chromadb.PersistentClient(path=db_path)
collection = client.get_or_create_collection(name="cusat_knowledge")

# Query for snippets from the specific source
results = collection.get(
    where={"source": "5Project.pdf"},
    limit=5
)

print(f"Total entries found for '5Project.pdf': {len(results['ids'])}")
if len(results['documents']) > 0:
    print("\nFirst sample document snippet:")
    print(results['documents'][0])
else:
    print("No documents found for this source.")
