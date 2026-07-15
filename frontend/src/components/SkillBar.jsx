function SkillBar({ skill, percent }) {
  return (
    <div className="skill-bar">
      <div className="skill-header">
        <span>{skill}</span>
        <span>{percent}%</span>
      </div>

      <div className="bar">
        <div
          className="bar-fill"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillBar;