import { useEffect, useState } from "react";

function ScoreCard({ score }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current++;

      setProgress(current);

      if (current >= score) {
        clearInterval(timer);
      }
    }, 15);

    return () => clearInterval(timer);
  }, [score]);

  let status = "";
  let color = "#2563EB";

  if (score >= 85) {
    status = "Excellent Match";
    color = "#22C55E";
  } else if (score >= 70) {
    status = "Good Match";
    color = "#EAB308";
  } else if (score >= 50) {
    status = "Average Match";
    color = "#F97316";
  } else {
    status = "Needs Improvement";
    color = "#EF4444";
  }

  return (
    <div className="score-card">
      <div
        className="score-circle"
        style={{
          background: `conic-gradient(
            ${color} ${progress}%,
            rgba(255,255,255,.12) ${progress}% 100%
          )`,
        }}
      >
        <div className="score-inner">
          <span>{progress}%</span>
        </div>
      </div>

      <h2>{status}</h2>

      <p>ATS Match Score</p>
    </div>
  );
}

export default ScoreCard;