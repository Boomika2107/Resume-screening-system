import { FaRobot, FaBrain } from "react-icons/fa";
import "./Header.css";
function Header() {
  return (
    <header className="header">

      <div className="header-left">
        <div className="logo">
          <FaRobot />
        </div>

        <div>
          <h1>AI Resume Screening System</h1>

          <p>
            Analyze your resume with the power of
            <span> Google Gemini AI</span>
          </p>
        </div>
      </div>

      <div className="header-right">
        <FaBrain />
        <span>Powered by Gemini</span>
      </div>

    </header>
  );
}

export default Header;