import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

function AnalyticsChart({ analysis }) {

  if (!analysis) return null;

  const data = [
    {
      name: "Matched",
      value: analysis.skills_found.length
    },
    {
      name: "Missing",
      value: analysis.missing_skills.length
    }
  ];

  const COLORS = ["#22C55E", "#EF4444"];

  return (

    <div className="result-box">

      <h2>📊 Skills Analytics</h2>

      <div style={{ width: "100%", height: 420 }}>

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius={130}
              innerRadius={60}
              paddingAngle={4}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
            >

              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend
              verticalAlign="bottom"
              align="center"
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default AnalyticsChart;