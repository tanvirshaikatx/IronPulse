import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function AdminRevenueChart({ stats }) {
  const data = [
    {
      name: "Revenue",
      value: stats.revenue || 0,
    },
  ];

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}