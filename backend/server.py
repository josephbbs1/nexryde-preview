from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional, Annotated
from bson import ObjectId
from pymongo import MongoClient
from datetime import datetime, timezone
from urllib.parse import urlencode, urlparse
import os
import re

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


# ----- Smart App Redirect (ASO deep-link) -----
PLAY_STORE_BASE = "https://play.google.com/store/apps/details"
PLAY_STORE_PACKAGE = "com.nexryde.app"
APP_STORE_BASE = "https://apps.apple.com/app/id6766440778"
APP_STORE_PT = "128351096"
UTM_KEYS = ("utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content")


def _detect_platform(ua: str) -> str:
    ua = (ua or "").lower()
    if re.search(r"android", ua):
        return "android"
    if re.search(r"iphone|ipad|ipod", ua) or ("mac" in ua and "mobile" in ua):
        return "ios"
    return "desktop"


def _frontend_origin(request: Request) -> str:
    """Fall back to the request's own origin so the redirect stays on the same host."""
    referer = request.headers.get("referer")
    if referer:
        p = urlparse(referer)
        if p.scheme and p.netloc:
            return f"{p.scheme}://{p.netloc}"
    host = request.headers.get("host", "")
    scheme = request.headers.get("x-forwarded-proto", "https")
    return f"{scheme}://{host}" if host else ""


@app.get("/api/app")
async def smart_app_redirect(request: Request):
    qp = dict(request.query_params)
    utms = {k: qp[k] for k in UTM_KEYS if k in qp and qp[k]}
    # Meta's extra ad macros (placement, site_source) are not part of the 5
    # standard UTM fields and are not forwarded to the Play Store referrer or
    # the App Store ct param, but they are kept in our own click log so this
    # source stays available for reporting.
    extra_ad_params = {k: qp[k] for k in ("placement", "site_source") if k in qp and qp[k]}

    ua = request.headers.get("user-agent", "")
    platform = _detect_platform(ua)

    # Log the click
    try:
        db.app_clicks.insert_one({
            "platform": platform,
            "user_agent": ua[:500],
            "utms": utms,
            "extra_ad_params": extra_ad_params,
            "referrer": request.headers.get("referer", ""),
            "ip": request.client.host if request.client else None,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
    except Exception:
        # Tracking must never block the redirect
        pass

    if platform == "android":
        params = {"id": PLAY_STORE_PACKAGE}
        if utms:
            # Play Install Referrer picks up utm_* inside the `referrer` query arg
            params["referrer"] = urlencode(utms)
        return RedirectResponse(url=f"{PLAY_STORE_BASE}?{urlencode(params)}", status_code=302)

    if platform == "ios":
        ct_raw = utms.get("utm_campaign") or utms.get("utm_source") or "nexryde"
        ct = re.sub(r"[^A-Za-z0-9_-]+", "-", ct_raw)[:40] or "nexryde"
        params = {"pt": APP_STORE_PT, "ct": ct, "mt": "8"}
        return RedirectResponse(url=f"{APP_STORE_BASE}?{urlencode(params)}", status_code=302)

    # Desktop → bounce back to the download page
    origin = _frontend_origin(request)
    extras = urlencode(utms)
    tail = "?desktop=1" + (f"&{extras}" if extras else "")
    target = f"{origin}/download{tail}" if origin else f"/download{tail}"
    return RedirectResponse(url=target, status_code=302)


@app.get("/api/app/stats")
async def app_click_stats():
    """Lightweight public counter — total installs triggered via the smart link."""
    total = db.app_clicks.count_documents({})
    android = db.app_clicks.count_documents({"platform": "android"})
    ios = db.app_clicks.count_documents({"platform": "ios"})
    desktop = db.app_clicks.count_documents({"platform": "desktop"})
    return {"total": total, "android": android, "ios": ios, "desktop": desktop}
