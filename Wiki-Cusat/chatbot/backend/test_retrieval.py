import chromadb
import os
from sentence_transformers import SentenceTransformer

def test_search():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(base_dir, "chroma_db")
    
    # Load model (must match main.py and indexer.py)
    model = SentenceTransformer("all-MiniLM-L6-v2")
    
    client = chromadb.PersistentClient(path=db_path)
    collection = client.get_or_create_collection(name="cusat_knowledge")
    
    query = "Who is the Vice Chancellor?"
    query_embedding = model.encode(query).tolist()
    
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=5
    )
    
    print(f"\nQuery: {query}")
    print(f"Results found: {len(results['documents'][0])}")
    for i, doc in enumerate(results['documents'][0]):
        dist = results['distances'][0][i]
        print(f"\nChunk {i+1} (Distance: {dist:.4f}, Source: {results['metadatas'][0][i]['source']}):")
        print(doc[:300] + "...")

if __name__ == "__main__":
    test_search()
