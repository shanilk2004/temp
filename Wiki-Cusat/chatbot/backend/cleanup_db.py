import chromadb
import os

def cleanup():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(base_dir, "chroma_db")
    client = chromadb.PersistentClient(path=db_path)
    
    try:
        client.delete_collection(name="cusat_knowledge")
        print("Successfully deleted collection 'cusat_knowledge'.")
    except Exception as e:
        print(f"Error deleting collection: {e}")

if __name__ == "__main__":
    cleanup()
