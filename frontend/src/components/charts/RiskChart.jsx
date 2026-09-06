import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function RiskChart({ suppliers = [] }) {
  const lowRisk = suppliers.filter(
    (s) => s.risk_level === "Low"
  ).length;

  const mediumRisk = suppliers.filter(
    (s) => s.risk_level === "Medium"
  ).length;

  const highRisk = suppliers.filter(
    (s) => s.risk_level === "High"
  ).length;

  const data = [
    {
      name: "Low Risk",
      value: lowRisk,
    },
    {
      name: "Medium Risk",
      value: mediumRisk,
    },
    {
      name: "High Risk",
      value: highRisk,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#f59e0b",
    "#ef4444",
  ];

  return (
    <div
      style={{
        width: "400px",
        height: "300px",
      }}
    >
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RiskChart;