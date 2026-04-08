import pytest
import requests
import os

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")

# Health check
def test_health_check():
    r = requests.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"

# Contact form
def test_contact_form_success():
    payload = {"name": "TEST_User", "email": "test@nexryde.com", "phone": "08012345678", "message": "Test message"}
    r = requests.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 200
    data = r.json()
    assert data.get("success") is True
    assert "id" in data

def test_contact_form_missing_name():
    payload = {"email": "test@nexryde.com", "message": "Test"}
    r = requests.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 422

def test_contact_form_missing_message():
    payload = {"name": "TEST_User", "email": "test@nexryde.com"}
    r = requests.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 422

# Waitlist form
def test_waitlist_new_email():
    import time
    email = f"TEST_waitlist_{int(time.time())}@nexryde.com"
    r = requests.post(f"{BASE_URL}/api/waitlist", json={"email": email, "name": "TEST_User"})
    assert r.status_code == 200
    data = r.json()
    assert data.get("success") is True

def test_waitlist_duplicate_email():
    email = "TEST_duplicate@nexryde.com"
    requests.post(f"{BASE_URL}/api/waitlist", json={"email": email})
    r = requests.post(f"{BASE_URL}/api/waitlist", json={"email": email})
    assert r.status_code == 200
    data = r.json()
    assert data.get("success") is True
    assert "already" in data.get("message", "").lower()

def test_waitlist_missing_email():
    r = requests.post(f"{BASE_URL}/api/waitlist", json={"name": "TEST_User"})
    assert r.status_code == 422
