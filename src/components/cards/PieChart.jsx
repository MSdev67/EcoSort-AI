import { PieChart, Pie, Tooltip, Cell } from "recharts";

const data = [
  { name: "Wet", value: 45 },
  { name: "Dry", value: 40 },
  { name: "Hazardous", value: 15 }
];

const COLORS = ["#22c55e", "#3b82f6", "#ef4444"];

export default function PieChartComponent() {
  return (
    <PieChart width={400} height={300}>
      <Pie data={data} dataKey="value" outerRadius={100}>
        {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
      </Pie>
      <Tooltip />
    </PieChart>
  );
}
