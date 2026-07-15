import os
import json
import google.generativeai as genai
from config import GEMINI_API_KEY
from flask import Flask, request, jsonify
from flask_cors import CORS
from PyPDF2 import PdfReader
from dotenv import load_dotenv
app = Flask(__name__)
CORS(app)
HISTORY_FILE = "history.json"

if not os.path.exists(HISTORY_FILE):
    with open(HISTORY_FILE, "w") as f:
        json.dump([], f)
load_dotenv()
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-2.5-flash")


@app.route("/")
def home():
    return "Hello Boomikaa! Welcome to AI Resume Screening System."


@app.route("/analyze", methods=["POST"])
def analyze():
    resume = request.files["resume"]
    job_description = request.form["jobDescription"]

    reader = PdfReader(resume)

    resume_text = ""

    for page in reader.pages:
        text = page.extract_text()
        if text:
            resume_text += text

    response = model.generate_content(f"""
You are a professional ATS (Applicant Tracking System).

Compare the resume with the job description like a real recruiter.

Resume:
{resume_text}

Job Description:
{job_description}

Instructions:

You are an experienced ATS used by top companies.

Evaluate the resume using these weights:

- Skills Match = 35%
- Experience = 20%
- Projects = 15%
- Education = 10%
- Keywords = 10%
- Resume Quality = 10%

Rules:

- Be strict.
- Missing required skills should reduce the score significantly.
- If the candidate is a fresher applying for an experienced role, reduce the score.
- If projects are unrelated, reduce the score.
- If keywords from the job description are missing, reduce the score.
- Only give above 90% for an almost perfect match.
- Most resumes should score between 40% and 80%.
- Return a realistic ATS score exactly as a recruiter would.

Also explain briefly why the score was given.

Return ONLY valid JSON.

{{
  "match_percentage": number,
  "skills_found": [],
  "missing_skills": [],
  "experience": "",
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "summary": "",
  "job_role_fit": "",
  "resume_rating": ""
}}

Return ONLY valid JSON.

summary:
Write 2-3 lines summarizing how well the resume matches the job.

job_role_fit:
Choose exactly one:
- Excellent Fit
- Good Fit
- Average Fit
- Poor Fit

resume_rating:
Choose exactly one:
- Excellent
- Very Good
- Good
- Average
- Needs Improvement

No markdown.
No explanation.
Only JSON.
""")

    result = json.loads(response.text)
    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    history.append(result)

    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=4)

    return jsonify(result)
@app.route("/history", methods=["GET"])
def history():

    with open(HISTORY_FILE, "r") as f:
        data = json.load(f)

    return jsonify(data[::-1])


if __name__ == "__main__":
    app.run(debug=True)