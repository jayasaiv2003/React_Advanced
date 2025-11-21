import { LineChart, Line, XAxis, YAxis, Legend, Tooltip, CartesianGrid } from "recharts";

const data = [
  { month: "Jan", sales: 2400, expenses: 2000 },
  { month: "Feb", sales: 3400, expenses: 2200 },
  { month: "Mar", sales: 2300, expenses: 1800 },
  { month: "Apr", sales: 2900, expenses: 2500 },
  { month: "Jun", sales: 3200, expenses: 2700 },
];


function LineCharts() {
    return (
        <div>
           <LineChart width={500} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="month"/>
            <YAxis/>
            <Tooltip/>
            <Legend/>     
            <Line type= "monotone" dataKey="sales" stroke="#8884d8"   />            //gap between the bars
            <Line type= "monotone" dataKey="expenses" stroke="#8884d8" />    
           </LineChart>
        </div>
    )
}

export default LineCharts;