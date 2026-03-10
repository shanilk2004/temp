import chromadb
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(base_dir, "chroma_db")

client = chromadb.PersistentClient(path=db_path)
collection = client.get_or_create_collection(name="cusat_knowledge")

# Query for snippets from the specific source
results = collection.get(
    where={"source": "cusat_projects.pdf"},
    limit=5
)

print(f"Total entries found for 'cusat_projects.pdf': {len(results['ids'])}")
if len(results['documents']) > 0:
    for i, doc in enumerate(results['documents']):
        print(f"\nSample {i+1}:")
        print(doc[:200])
else:
    print("No documents found for this source.")
