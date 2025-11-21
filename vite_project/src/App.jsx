import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BarCharts from './BarCharts'
import LineChart from './LineCharts'
import MonthlySalesPieChart from './PieCharts'
import LineCharts from './LineCharts'
import ProductPieChart from './PieCharts'


function App() {
  return (
    
      <div>
         <BarCharts/>
         <LineCharts/>
        <ProductPieChart/>
      </div>
       
    
  )
}

export default App       
