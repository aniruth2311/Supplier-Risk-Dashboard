import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function CategoryChart({
  suppliers = [],
}) {
  const categories = {};

  suppliers.forEach((supplier) => {
    categories[supplier.category] =
      (categories[supplier.category] || 0) + 1;
  });

  const data = Object.keys(categories).map(
    (key) => ({
      category: key,
      count: categories[key],
    })
  );

  const CustomTick = ({
    x,
    y,
    payload,
  }) => {
    const words =
      payload.value.split(" ");

    const middle = Math.ceil(
      words.length / 2
    );

    const line1 = words
      .slice(0, middle)
      .join(" ");

    const line2 = words
      .slice(middle)
      .join(" ");

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          fill="white"
          textAnchor="middle"
          fontSize="12"
        >
          <tspan x="0" dy="15">
            {line1}
          </tspan>

          {line2 && (
            <tspan x="0" dy="15">
              {line2}
            </tspan>
          )}
        </text>
      </g>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
      }}
    >
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 70,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="category"
            interval={0}
            height={70}
            tick={<CustomTick />}
          />

          <YAxis
            tick={{
              fill: "white",
            }}
          />

          <Tooltip />

          <Bar
            dataKey="count"
            fill="#38bdf8"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryChart;