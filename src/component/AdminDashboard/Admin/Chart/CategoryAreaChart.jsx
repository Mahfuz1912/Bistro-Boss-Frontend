import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";


const colors = [
  "#1E90FF", 
  "#10B981", 
  "#FACC15", 
  "#FB923C", 
  "#A855F7", 
];

const getPath = (x, y, width, height) => {
  return `
    M${x},${y + height}
    C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
    ${x + width / 2},${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height}
    ${x + width},${y + height}
    Z
  `;
};

const TriangleBar = ({ fill, x, y, width, height }) => {
  return (
    <path
      d={getPath(x, y, width, height)}
      fill={fill}
      stroke="none"
    />
  );
};

// =====================
// Main Component
// =====================
export default function CategoryHistogram({ data }) {
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <BarChart
        width={600}
        height={380}
        data={data}
        margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar
          dataKey="orderCount"
          shape={<TriangleBar />}
          label={{ position: "top" }}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Bar>
        <RechartsDevtools />
      </BarChart>
    </div>
  );
}
