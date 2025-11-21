import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { name: "Jan", usage: 450 },
  { name: "Feb", usage: 340 },
  { name: "Mar", usage: 73 },
  { name: "Apr", usage: 230 },
  { name: "May", usage: 81 },
  { name: "Jun", usage: 364 },
  { name: "Jul", usage: 228 },
  { name: "Aug", usage: 65 },
];

const ConsumptionChart = () => (
  <LineChart width={600} height={250} data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Line type="monotone" dataKey="usage" stroke="#000" strokeWidth={2} dot={{ r: 4 }} />
  </LineChart>
);

export default ConsumptionChart;
