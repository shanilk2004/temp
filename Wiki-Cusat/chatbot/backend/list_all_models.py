import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.environ.get('GOOGLE_API_KEY'))

with open('available_models.txt', 'w') as f:
    try:
        models = genai.list_models()
        for m in models:
            f.write(f"{m.name} | {m.supported_generation_methods}\n")
        print("Models list saved to available_models.txt")
    except Exception as e:
        f.write(f"Error: {str(e)}\n")
        print(f"Error: {e}")
