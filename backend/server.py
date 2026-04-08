from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional, Annotated
from bson import ObjectId
from pymongo import MongoClient
from datetime import datetime, timezone
import os

app = FastAPI(title="NEXRYDE API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URL = os.environ.get("MONGO_URL", "").strip('"\'')
DB_NAME = os.environ.get("DB_NAME", "nexryde_db").strip('"\'')
if not MONGO_URL:
    MONGO_URL = "mongodb://localhost:27017"
if not DB_NAME:
    DB_NAME = "nexryde_db"

client = MongoClient(MONGO_URL)
db = client[DB_NAME]

def PyObjectId(v):
    if isinstance(v, ObjectId):
        return str(v)
    return str(ObjectId(v))

class ContactForm(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str

class WaitlistForm(BaseModel):
    email: str
    name: Optional[str] = None

@app.get("/api/")
async def root():
    return {"message": "NEXRYDE API is live", "status": "ok"}

@app.post("/api/contact")
async def submit_contact(form: ContactForm):
    doc = {
        "name": form.name,
        "email": form.email,
        "phone": form.phone,
        "message": form.message,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    result = db.contacts.insert_one(doc)
    return {"success": True, "message": "Thank you! We'll get back to you shortly.", "id": str(result.inserted_id)}

@app.post("/api/waitlist")
async def join_waitlist(form: WaitlistForm):
    existing = db.waitlist.find_one({"email": form.email})
    if existing:
        return {"success": True, "message": "You're already on the waitlist! We'll notify you when the app launches."}
    doc = {
        "email": form.email,
        "name": form.name,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    db.waitlist.insert_one(doc)
    return {"success": True, "message": "You're on the waitlist! We'll notify you when NEXRYDE launches."}

@app.get("/api/health")
async def health():
    return {"status": "healthy"}
