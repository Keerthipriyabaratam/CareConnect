import firebase_admin
from firebase_admin import credentials
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

if not firebase_admin._apps:
    cred = credentials.Certificate(
        BASE_DIR / "firebase" / "serviceAccountKey.json"
    )
    firebase_admin.initialize_app(cred)
    print("✅ Firebase initialized successfully!")