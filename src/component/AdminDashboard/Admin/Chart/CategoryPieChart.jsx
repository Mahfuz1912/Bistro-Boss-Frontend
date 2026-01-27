import {
  Cell,
  Pie,
  PieChart,
  Tooltip,
  Legend,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";

// =====================
// Colors
// =====================
const COLORS = [
  "#1E90FF", // Dessert
  "#10B981", // Pizza
  "#FACC15", // Salad
  "#FB923C", // Soup
  "#A855F7", // Drinks
];

// =====================
// Label Logic
// =====================
const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle = 0,
  innerRadius = 0,
  outerRadius = 0,
  percent = 0,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={14}
      fontWeight="bold"
    >
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

// =====================
// Main Component
// =====================
export default function CategoryPieChart({
  data = [],
  isAnimationActive = true,
}) {
  if (!data.length) {
    return <p style={{ textAlign: "center" }}>No data available</p>;
  }

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <PieChart width={400} height={400}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={140}
          labelLine={false}
          label={renderCustomizedLabel}
          isAnimationActive={isAnimationActive}
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${entry.name}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
        <RechartsDevtools />
      </PieChart>
    </div>
  );
}
