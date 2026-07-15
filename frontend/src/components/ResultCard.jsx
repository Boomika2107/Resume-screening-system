import ScoreCard from "./ScoreCard";
import SkillBar from "./SkillBar";

function ResultCard({ analysis }) {

  if (!analysis) return null;

  return (
    <div className="result-box">

      <h2 className="result-title">Resume Analysis</h2>

      <ScoreCard score={analysis.match_percentage} />

      <div className="analysis-grid">

        <div className="analysis-card">

          <h3>✅ Skills Found</h3>

          {analysis.skills_found.map((skill, index) => (

            <SkillBar
              key={index}
              skill={skill}
              percent={100 - (index * 8)}
            />

          ))}

        </div>

        <div className="analysis-card">

          <h3>❌ Missing Skills</h3>

          <div className="chip-container">

            {analysis.missing_skills.map((skill, index) => (

              <span className="missing-chip" key={index}>
                {skill}
              </span>

            ))}

          </div>

        </div>

        <div className="analysis-card">

          <h3>💼 Experience</h3>

          <p>{analysis.experience}</p>

        </div>

        <div className="analysis-card">

          <h3>💪 Strengths</h3>

          <ul>

            {analysis.strengths.map((item, index) => (

              <li key={index}>{item}</li>

            ))}

          </ul>

        </div>

        <div className="analysis-card">

          <h3>⚠️ Weaknesses</h3>

          <ul>

            {analysis.weaknesses.map((item, index) => (

              <li key={index}>{item}</li>

            ))}

          </ul>

        </div>

        <div className="analysis-card">

          <h3>💡 Suggestions</h3>

          <ul>

            {analysis.suggestions.map((item, index) => (

              <li key={index}>{item}</li>

            ))}

          </ul>

        </div>

      </div>

    </div>
  );

}

export default ResultCard;