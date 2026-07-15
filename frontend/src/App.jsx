import { useState } from "react";
import History from "./components/History";
import AnalyticsChart from "./components/AnalyticsChart";
import jsPDF from "jspdf";
import {
  FaSearch,
  FaCloudUploadAlt,
  FaSpinner
} from "react-icons/fa";
import "./App.css";
import Header from "./components/Header";
import ResultCard from "./components/ResultCard";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  function handleFileChange(event) {
    const file = event.target.files[0];
    setResume(file);
  }
  function handleDragOver(e){
    e.preventDefault();
    setDragging(true);
}

function handleDragLeave(){
    setDragging(false);
}

function handleDrop(e){
    e.preventDefault();

    setDragging(false);

    const file = e.dataTransfer.files[0];

    if(file){
        setResume(file);
    }
}

  function handleJobDescriptionChange(event) {
    setJobDescription(event.target.value);
  }

  async function handleAnalyze() {
    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    if (jobDescription.trim() === "") {
      alert("Please enter the Job Description.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);
      setAnalysis(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong while analyzing the resume.");
    } finally {
      setLoading(false);
    }
  }
  function downloadReport() {

    if(!analysis) return;

    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("AI Resume Screening Report",20,20);

    pdf.setFontSize(14);

    pdf.text(`ATS Match Score : ${analysis.match_percentage}%`,20,40);

    pdf.text(`Experience : ${analysis.experience}`,20,55);

    pdf.text("Skills Found:",20,75);

    analysis.skills_found.forEach((skill,index)=>{
        pdf.text(`• ${skill}`,25,85+(index*8));
    });

    let y=95+(analysis.skills_found.length*8);

    pdf.text("Missing Skills:",20,y);

    analysis.missing_skills.forEach((skill,index)=>{
        pdf.text(`• ${skill}`,25,y+10+(index*8));
    });

    pdf.save("Resume_Report.pdf");

}

   return (
  <div className="app">

    <Header />

    <div className="main-card">

      <div className="input-grid">

        <div className="upload-section">

          <h3>📄 Upload Resume</h3>

          <div
            className={`upload-box ${dragging ? "dragging" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >

            <div className="upload-icon">
              <FaCloudUploadAlt />
            </div>

            <h4>Drag & Drop Resume Here</h4>

            <p>or</p>

            <label htmlFor="resume-upload" className="upload-btn">
              Browse Files
            </label>

            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            <small>PDF • DOC • DOCX • Max 5MB</small>

            {resume && (
              <div className="uploaded-file">
                📄 {resume.name}
              </div>
            )}

          </div>

        </div>

        <div className="job-section">

          <h3>💼 Job Description</h3>

          <textarea
            rows="13"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={handleJobDescriptionChange}
          />

        </div>

      </div>

      <div className="button-section">

        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading}
        >

          {loading ? (
            <>
              <FaSpinner className="spinner" />
              Analyzing with Gemini AI...
            </>
          ) : (
            <>
              <FaSearch />
              Analyze Resume
            </>
          )}

        </button>

      </div>

      {loading && (
        <div className="loading-message">
          🤖 AI is analyzing your resume...
          <br />
          <small>Comparing resume with job description...</small>
        </div>
      )}

      <ResultCard analysis={analysis} />

 <AnalyticsChart analysis={analysis} /> 
<History />

{analysis && (
  <button
    className="download-btn"
    onClick={downloadReport}
  >
    📄 Download Report
  </button>
)}

    </div>

    <footer>
      Built with ❤️ using React • Flask • Gemini AI
    </footer>

  </div>
);
}

export default App;