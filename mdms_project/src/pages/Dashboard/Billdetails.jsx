import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const BillDetails = () => {
  const { id } = useParams(); // get bill id from URL
  const navigate = useNavigate();

  // For now, mock data (later you can fetch via API)
  const bill = {
    month: "September 2025",
    totalAmount: "₹1230",
    dueDate: "12 Oct 2025",
    status: "Pending",
    details: [
      { date: "01 Sep 2025", reading: "25 kWh", consumption: "25 kWh", cost: "₹120" },
    ],
  };

  return (
    <div className="p-6">
      <button
        className="text-blue-500 mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h2 className="text-lg font-semibold mb-4">
        Bill Details – {bill.month}
      </h2>

      <table className="border w-full mb-4">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Month</th>
            <th className="border p-2">Total Amount</th>
            <th className="border p-2">Due Date</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">{bill.month}</td>
            <td className="border p-2">{bill.totalAmount}</td>
            <td className="border p-2">{bill.dueDate}</td>
            <td className="border p-2">{bill.status}</td>
          </tr>
        </tbody>
      </table>

      <table className="border w-full mb-4">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Date</th>
            <th className="border p-2">Reading</th>
            <th className="border p-2">Consumption</th>
            <th className="border p-2">Cost</th>
          </tr>
        </thead>
        <tbody>
          {bill.details.map((d, i) => (
            <tr key={i}>
              <td className="border p-2">{d.date}</td>
              <td className="border p-2">{d.reading}</td>
              <td className="border p-2">{d.consumption}</td>
              <td className="border p-2">{d.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-3">
        <button className="border px-3 py-1 rounded">Download PDF</button>
        <button className="border px-3 py-1 rounded">Print Bill</button>
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Pay Now</button>
      </div>
    </div>
  );
};

export default BillDetails;
