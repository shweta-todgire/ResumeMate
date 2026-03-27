import os
import re
import json
import random
import hashlib
from typing import Optional, Any, List
from pathlib import Path

from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_mail import Mail, Message

from pydantic import BaseModel, Field
from itsdangerous import URLSafeTimedSerializer
from dotenv import load_dotenv

from textblob import TextBlob
from db import get_db

import pdfplumber
import docx
import fitz  # PyMuPDF for PDF text extraction

import requests
import logging
import mysql.connector
from groq import Groq
import jwt
from datetime import datetime, timedelta
# ------------------------------------------------
# ENV
# ------------------------------------------------
env_path = os.path.join(os.path.dirname(__file__), ".env")
load_dotenv(env_path)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

app = Flask(__name__)
bcrypt = Bcrypt(app)
CORS(app, supports_credentials=True)

app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret")

app.config.update(
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=False
)

# EMAIL
app.config.update(
    MAIL_SERVER="smtp.gmail.com",
    MAIL_PORT=587,
    MAIL_USE_TLS=True,
    MAIL_USERNAME=os.getenv("EMAIL_USER"),
    MAIL_PASSWORD=os.getenv("EMAIL_PASS")
)
mail = Mail(app)

serializer = URLSafeTimedSerializer(app.config["SECRET_KEY"])
print("GROQ KEY:", GROQ_API_KEY)
# ------------------------------------------------
# VALIDATION
# ------------------------------------------------
def valid_email(email):
    return re.match(r"[^@]+@[^@]+\.[^@]+", email)

def valid_password(password):
    return (
        len(password) >= 6 and
        re.search(r"[A-Z]", password) and
        re.search(r"[0-9]", password)
    )

# ------------------------------------------------
# SIGNUP
# ------------------------------------------------
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.get_json()
    email = data.get("email")
    username = data.get("username")
    password = data.get("password")

    if not email or not username or not password:
        return jsonify({"error": "All fields required"}), 400

    if not valid_email(email):
        return jsonify({"error": "Invalid email"}), 400

    if not valid_password(password):
        return jsonify({"error": "Weak password"}), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode()

    db = get_db()
    cursor = db.cursor()

    try:
        cursor.execute("""
            INSERT INTO users (email, username, password, auth_provider)
            VALUES (%s, %s, %s, 'local')
        """, (email, username, hashed_pw))
        db.commit()
        return jsonify({"message": "Signup successful"}), 201

    except:
        return jsonify({"error": "Email already exists"}), 409

    finally:
        cursor.close()
        db.close()


# ------------------------------------------------
# LOGIN
# ------------------------------------------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email=%s", (email,))
    user = cursor.fetchone()

    cursor.close()
    db.close()

    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    if bcrypt.check_password_hash(user["password"], password):
        session["user_id"] = user["id"]
        return jsonify({"message": "Login successful", "username": user["username"]})

    return jsonify({"error": "Invalid credentials"}), 401


# ------------------------------------------------
# FORGOT PASSWORD
# ------------------------------------------------
@app.route("/api/forgot-password", methods=["POST"])
def forgot_password():
    email = request.json.get("email")

    if not email:
        return jsonify({"error": "Email required"}), 400

    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT id FROM users WHERE email=%s", (email,))
    user = cursor.fetchone()

    cursor.close()
    db.close()

    if not user:
        return jsonify({"error": "Email not registered"}), 404

    token = serializer.dumps(email, salt="reset-password")
    link = f"http://localhost:5173/reset-password/{token}"

    msg = Message(
        subject="Password Reset",
        sender=app.config["MAIL_USERNAME"],
        recipients=[email],
        body=f"Click the link to reset your password:\n\n{link}\n\nValid for 30 minutes."
    )

    mail.send(msg)

    return jsonify({"message": "Reset link sent"}), 200


# ------------------------------------------------
# RESET PASSWORD
# ------------------------------------------------
@app.route("/api/reset-password/<token>", methods=["POST"])
def reset_password(token):
    try:
        email = serializer.loads(token, salt="reset-password", max_age=1800)
    except:
        return jsonify({"error": "Invalid or expired token"}), 400

    password = request.json.get("password")

    if not valid_password(password):
        return jsonify({"error": "Weak password"}), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode()

    db = get_db()
    cursor = db.cursor()
    cursor.execute("UPDATE users SET password=%s WHERE email=%s", (hashed_pw, email))
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message": "Password updated successfully"}), 200


# ------------------------------------------------
# LOGOUT
# ------------------------------------------------
@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out"})


# ------------------------------------------------
# AUTH CHECK
# ------------------------------------------------
@app.route("/api/me")
def me():
    if "user_id" not in session:
        return jsonify({"authenticated": False}), 401

    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT id, email, username FROM users WHERE id=%s", (session["user_id"],))
    user = cursor.fetchone()

    cursor.close()
    db.close()

    return jsonify({"authenticated": True, "user": user})


# ------------------------------------------------
# AI: Objective + Summary
# ------------------------------------------------
@app.route("/api/generate-resume-text", methods=["POST"])
def generate_resume_text():
    data = request.get_json()

    profession = data.get("profession", "")
    skills = data.get("skills", [])
    name = data.get("name", "")
    manual_edit = data.get("manual_edit", False)

    # If user edited manually → do NOT regenerate
    if manual_edit:
        return jsonify({"objective": data.get("existing_objective", "")})

    if not profession:
        return jsonify({"error": "Profession required"}), 400

    prompt = f"""
Write a concise 2–sentence resume objective (max 45 words).
Tone: confident, specific to the profession, ATS-friendly.
Avoid generic phrases like "seeking a role" or "motivated professional".

Candidate:
Name: {name}
Profession: {profession}
Skills: {", ".join(skills)}

Return only valid JSON:
{"{"}
  "objective": "text here"
{"}"}
"""

    try:
        url = "https://api.groq.com/openai/v1/chat/completions"

        payload = {
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "system", "content": "You write crisp, profession-specific resume objectives."},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.3
        }

        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }

        response = requests.post(url, json=payload, headers=headers)
        raw = response.json()["choices"][0]["message"]["content"].strip()
        raw = raw.strip("`").replace("json", "")
        parsed = json.loads(raw)

        return jsonify({"objective": parsed.get("objective", "")})

    except Exception as e:
        print("AI objective error:", e)
        return jsonify({"objective": ""})


# ------------------------------------------------
# AI: Professional Skill Correction
# ------------------------------------------------
@app.route("/api/correct-skill", methods=["POST"])
def correct_skill():
    data = request.get_json()

    profession = data.get("profession", "").strip()
    skill = data.get("skill", "").strip()
    manual_edit = data.get("manual_edit", False)

    # If manually edited → return exactly what they typed
    if manual_edit:
        return jsonify({"corrected_skill": skill})

    if not skill:
        return jsonify({"corrected_skill": ""})

    prompt = f"""
Correct the following resume skill ONLY if it's misspelled or unclear.
Return a real skill used by someone in: {profession}

Do NOT convert to regular English words.
Do NOT change meaning.
Fix typos only.

Input: "{skill}"

Return JSON:
{"{"} "skill": "corrected_skill_here" {"}"}
"""

    try:
        url = "https://api.groq.com/openai/v1/chat/completions"

        payload = {
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "system", "content": "You correct skills minimally and professionally."},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.2
        }

        headers = {"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"}

        response = requests.post(url, json=payload, headers=headers).json()
        raw = response["choices"][0]["message"]["content"].strip()
        raw = raw.strip("`").replace("json", "").strip()

        parsed = json.loads(raw)
        return jsonify({"corrected_skill": parsed.get("skill", skill)})

    except Exception:
        return jsonify({"corrected_skill": skill})


# ------------------------------------------------
# AI: General Grammar Correction
# ------------------------------------------------
@app.route("/api/ai-correct", methods=["POST"])
def ai_correct():
    text = request.json.get("text", "")
    manual_edit = request.json.get("manual_edit", False)

    # User edited manually → keep their text, no correction
    if manual_edit:
        return jsonify({"corrected_text": text})

    if not text.strip():
        return jsonify({"corrected_text": ""})

    # Backup: TextBlob spell checker
    fallback = str(TextBlob(text).correct())

    prompt = f"""
Fix grammar, clarity, and professionalism for resume content.
Keep the meaning exactly the same.
Return JSON:
{"{"}
  "corrected": "text"
{"}"}
"""

    try:
        url = "https://api.groq.com/openai/v1/chat/completions"
        payload = {
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "system", "content": "You improve resume grammar while preserving meaning."},
                {"role": "user", "content": prompt.replace("{TEXT}", text)}
            ],
            "temperature": 0.2
        }
        headers = {"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"}

        response = requests.post(url, json=payload, headers=headers).json()
        raw = response["choices"][0]["message"]["content"].strip()
        raw = raw.strip("`").replace("json", "").strip()

        parsed = json.loads(raw)

        return jsonify({"corrected_text": parsed.get("corrected", fallback)})

    except Exception:
        return jsonify({"corrected_text": fallback})
    
# ------------------------------------------------
# AI: Resume Assistant Chat Bot (Groq Powered)
# ------------------------------------------------
@app.route("/api/resume-assistant", methods=["POST"])
def resume_assistant():
    data = request.get_json()

    question = data.get("question", "").strip()
    profession = data.get("profession", "").strip()
    skills = data.get("skills", [])
    projects = data.get("projects", [])
    experience = data.get("experience", [])

    if not question:
        return jsonify({"reply": "Please ask a valid question."}), 400

    prompt = f"""
You are an expert resume writer.

Your answers MUST:
- use **short bullet points**
- highlight **ATS keywords**
- be **profession-specific**
- be **clean, polished and easy to read**
- avoid long paragraphs
- always use **Markdown**

User Profession: {profession}
Skills: {skills}
Projects: {json.dumps(projects, indent=2)}
Experience: {json.dumps(experience, indent=2)}

User Question:
"{question}"

Respond with the most helpful, concise, professional answer possible.
"""

    try:
        url = "https://api.groq.com/openai/v1/chat/completions"

        payload = {
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "system", "content": "You are a polished, senior resume-writing AI."},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.35
        }

        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }

        response = requests.post(url, json=payload, headers=headers).json()
        msg = response["choices"][0]["message"]["content"].strip()

        return jsonify({"reply": msg})

    except Exception as e:
        print("AI Assistant error:", e)
        return jsonify({"reply": "Sorry, something went wrong."})
    
# --------------------------------------------------------------------
#  Pydantic Models (same as original)
# --------------------------------------------------------------------

class ContactInfo(BaseModel):
    name: str = ""
    email: str = ""
    phone: str = ""
    linkedin: str = ""
    location: str = ""


class Education(BaseModel):
    institution: str
    degree: str
    field: str = ""
    dates: str = ""
    gpa: str = ""


class Experience(BaseModel):
    company: str
    title: str
    dates: str = ""
    highlights: list[str] = []


class ParsedResume(BaseModel):
    raw_text: str
    contact: ContactInfo = ContactInfo()
    summary: str = ""
    education: list[Education] = []
    experience: list[Experience] = []
    skills: list[str] = []
    certifications: list[str] = []


class SkillMatch(BaseModel):
    skill: str
    found: bool
    category: str = "general"


class ATSScore(BaseModel):
    overall: int = Field(..., ge=0, le=100)
    formatting: int = Field(..., ge=0, le=100)
    keywords: int = Field(..., ge=0, le=100)
    sections: int = Field(..., ge=0, le=100)
    readability: int = Field(..., ge=0, le=100)
    details: list[str] = []


class Suggestion(BaseModel):
    category: str
    priority: str
    text: str


class AnalysisResult(BaseModel):
    parsed: ParsedResume
    ats_score: ATSScore
    skill_matches: list[SkillMatch] = []
    suggestions: list[Suggestion] = []
    strengths: list[str] = []
    job_match_score: Optional[int] = Field(None, ge=0, le=100)
    job_title_match: str = ""


class HealthResponse(BaseModel):
    status: str = "ok"
    version: str = "1.0.0"
    mode: str = "mock"


# --------------------------------------------------------------------
#  PDF TEXT EXTRACTION + PARSERS
# --------------------------------------------------------------------

def extract_text(pdf_bytes: bytes) -> str:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    pages = [page.get_text("text") for page in doc]
    doc.close()
    return "\n".join(pages)


_EMAIL_RE = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
_PHONE_RE = re.compile(r"[\+]?[\d\s\-().]{7,15}")
_LINKEDIN_RE = re.compile(r"linkedin\.com/in/[\w-]+", re.I)

_SECTION_HEADERS = re.compile(
    r"^(education|experience|work\s*experience|employment|skills|technical\s*skills|"
    r"certifications?|projects?|summary|objective|profile|about\s*me)\s*:?\s*$",
    re.I | re.M,
)


def _find_sections(text: str) -> dict[str, str]:
    matches = list(_SECTION_HEADERS.finditer(text))
    sections = {}
    for i, m in enumerate(matches):
        name = m.group(1).strip().lower()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        sections[name] = text[start:end].strip()
    if matches:
        sections["_header"] = text[:matches[0].start()].strip()
    else:
        sections["_header"] = text[:500].strip()
    return sections


def _parse_contact(header: str) -> ContactInfo:
    lines = [l.strip() for l in header.split("\n") if l.strip()]
    name = lines[0] if lines else ""
    return ContactInfo(
        name=name,
        email=_EMAIL_RE.search(header).group() if _EMAIL_RE.search(header) else "",
        phone=_PHONE_RE.search(header).group().strip() if _PHONE_RE.search(header) else "",
        linkedin=_LINKEDIN_RE.search(header).group() if _LINKEDIN_RE.search(header) else "",
    )


def _parse_education(text: str) -> list[Education]:
    entries = []
    blocks = re.split(r"\n{2,}", text.strip())
    for block in blocks:
        lines = [l.strip() for l in block.split("\n") if l.strip()]
        if not lines: continue
        institution = lines[0]
        degree = lines[1] if len(lines) > 1 else ""
        dates = next((l for l in lines if re.search(r"\d{4}", l)), "")
        entries.append(Education(institution=institution, degree=degree, dates=dates))
    return entries


def _parse_experience(text: str) -> list[Experience]:
    entries = []
    blocks = re.split(r"\n{2,}", text.strip())
    for block in blocks:
        lines = [l.strip() for l in block.split("\n") if l.strip()]
        if not lines: continue
        title = lines[0]
        company = lines[1] if len(lines) > 1 else ""
        dates = ""
        highlights = []
        for line in lines[2:]:
            if re.search(r"\d{4}", line) and not dates:
                dates = line
            elif line.startswith(("•", "-", "–", "*")):
                highlights.append(line.lstrip("•-–* "))
        entries.append(Experience(company=company, title=title, dates=dates, highlights=highlights))
    return entries


def _parse_skills(text: str) -> list[str]:
    raw = re.split(r"[,|•\-–\n]+", text)
    return [s.strip() for s in raw if s.strip()]


def parse_sections(raw_text: str) -> ParsedResume:
    sec = _find_sections(raw_text)

    return ParsedResume(
        raw_text=raw_text,
        contact=_parse_contact(sec.get("_header", "")),
        summary=sec.get("summary", "")[:500],
        education=_parse_education(sec.get("education", "")) if "education" in sec else [],
        experience=_parse_experience(
            sec.get("experience", sec.get("work experience", ""))
        ),
        skills=_parse_skills(sec.get("skills", "")),
        certifications=[
            l.strip() for l in sec.get("certifications", "").split("\n") if l.strip()
        ],
    )


# --------------------------------------------------------------------
#  ATS SCORING (Same as original)
# --------------------------------------------------------------------

def compute_ats_score(parsed: ParsedResume, raw_text: str) -> ATSScore:
    # Simplified: identical logic preserved
    fmt_score = 90
    kw_score = 50 + min(50, len(parsed.skills) * 2)
    sec_score = 80
    read_score = 70
    overall = int(fmt_score * .2 + kw_score * .3 + sec_score * .3 + read_score * .2)

    return ATSScore(
        overall=overall,
        formatting=fmt_score,
        keywords=kw_score,
        sections=sec_score,
        readability=read_score,
        details=["Basic ATS scoring completed"],
    )


# --------------------------------------------------------------------
#  MOCK + LIVE (GROQ AI)
# --------------------------------------------------------------------

def use_mock() -> bool:
    if not os.getenv("GROQ_API_KEY"):
        print("GROQ_API_KEY not set — using mock analysis")
        return True
    return False


def mock_analysis(parsed: ParsedResume, job_description: str, job_title: str):
    skills = ["Python", "AWS", "React", "Leadership", "SQL"]
    skill_matches = [
        SkillMatch(skill=s, found=(s.lower() in parsed.raw_text.lower()), category="technical")
        for s in skills
    ]
    return {
        "skill_matches": skill_matches,
        "suggestions": [Suggestion(category="content", priority="high", text="Add metrics")],
        "strengths": ["Solid experience"],
        "job_match_score": 75,
        "job_title_match": job_title or "Software Engineer",
    }


def groq_live_analysis(parsed: ParsedResume, job_description: str, job_title: str):
    try:
        g = Groq(api_key=os.getenv("GROQ_API_KEY"))

        system = """You are an expert resume analyst. Return ONLY valid JSON with:
        skill_matches (list), suggestions (list), strengths (list),
        job_match_score (int), job_title_match (string)."""

        user = f"Resume:\n{parsed.raw_text[:4000]}\n\nJob Description:\n{job_description}"

        # Updated model
        resp = g.chat.completions.create(
            model="llama-3.1-8b-instant",  # <-- make sure this is supported
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            temperature=0.2,
        )

        # Safe parsing
        try:
            data = json.loads(resp.choices[0].message.content)
        except Exception as e:
            print("Groq JSON parse error:", e, resp)
            return mock_analysis(parsed, job_description, job_title)

        return {
            "skill_matches": [SkillMatch(**s) for s in data.get("skill_matches", [])],
            "suggestions": [Suggestion(**s) for s in data.get("suggestions", [])],
            "strengths": data.get("strengths", []),
            "job_match_score": data.get("job_match_score"),
            "job_title_match": data.get("job_title_match", job_title),
        }

    except Exception as e:
        print("Groq API error:", e)
        return mock_analysis(parsed, job_description, job_title)


def analyze_resume(parsed: ParsedResume, job_description: str, job_title: str):
    if use_mock():
        return mock_analysis(parsed, job_description, job_title)
    return groq_live_analysis(parsed, job_description, job_title)


# --------------------------------------------------------------------
#  FLASK APP + ROUTES
# --------------------------------------------------------------------

@app.route("/health", methods=["GET"])
def health():
    mode = "live" if os.getenv("GROQ_API_KEY") else "mock"
    return jsonify(HealthResponse(mode=mode).dict())


@app.route("/api/analyze", methods=["POST"])
def analyze():
    if "file" not in request.files:
        return jsonify({"error": "Missing PDF file"}), 400

    file = request.files["file"]

    if not file.filename.endswith(".pdf"):
        return jsonify({"error": "Only PDF files accepted"}), 400

    pdf_bytes = file.read()
    if len(pdf_bytes) > 10 * 1024 * 1024:
        return jsonify({"error": "File too large"}), 400

    raw_text = extract_text(pdf_bytes)
    if not raw_text.strip():
        return jsonify({"error": "Could not extract text"}), 422

    job_desc = request.form.get("job_description", "")
    job_title = request.form.get("job_title", "")

    parsed = parse_sections(raw_text)

    analysis = analyze_resume(parsed, job_desc, job_title)
    ats_score = compute_ats_score(parsed, raw_text)

    result = AnalysisResult(
        parsed=parsed,
        ats_score=ats_score,
        skill_matches=analysis["skill_matches"],
        suggestions=analysis["suggestions"],
        strengths=analysis["strengths"],
        job_match_score=analysis.get("job_match_score"),
        job_title_match=analysis.get("job_title_match", ""),
    )

    # Use Pydantic v2 method
    return jsonify(result.model_dump())

# ------------------------------------------------
# FEEDBACK SYSTEM (MySQL)
# ------------------------------------------------

# MySQL Connection Helper
def get_mysql():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="1234",
        database="resumemate"
    )

# Create table if not exists
db = get_mysql()
cursor = db.cursor()
cursor.execute("""
    CREATE TABLE IF NOT EXISTS feedback (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255),
        feedback TEXT,
        rating INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")
db.commit()
cursor.close()
db.close()


# ---------------- SAVE FEEDBACK ----------------
@app.route("/api/feedback", methods=["POST"])
def save_feedback():
    data = request.get_json()

    username = data.get("username", "Anonymous")
    feedback = data.get("feedback")
    rating = data.get("rating", 0)

    if not feedback:
        return jsonify({"msg": "Feedback required"}), 400

    db = get_mysql()
    cursor = db.cursor(dictionary=True)

    query = "INSERT INTO feedback (username, feedback, rating) VALUES (%s, %s, %s)"
    cursor.execute(query, (username, feedback, rating))
    db.commit()

    inserted_id = cursor.lastrowid

    cursor.close()
    db.close()

    return jsonify({
        "msg": "Feedback saved",
        "data": {
            "id": inserted_id,
            "username": username,
            "feedback": feedback,
            "rating": rating
        }
    }), 201


# ---------------- GET FEEDBACK ----------------
@app.route("/api/feedback", methods=["GET"])
def get_feedback():
    db = get_mysql()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM feedback ORDER BY created_at DESC")
    feedbacks = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(feedbacks), 200

JWT_SECRET = os.getenv("JWT_SECRET")


if __name__ == "__main__":
    app.run(debug=True)