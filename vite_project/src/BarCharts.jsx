import { BarChart, Bar, XAxis, YAxis, Legend, Tooltip, CartesianGrid } from "recharts";

const data= [
    {month: "jan", sales:4000},
    {month : "feb", sales: 3000},
    {month: "mar", sales:3600},
    {month: "apr", sales: 6000},
    {month : "may", sales: 5000},
];

function BarCharts() {
    return (
        <div>
           <BarChart width={500} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="month"/>
            <YAxis/>
            <Tooltip/>
            <Legend/>                     //gap between the bars
            <Bar dataKey="sales" fill="#FF0000"/>
           </BarChart>
        </div>
    )
}

export default BarCharts;