import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Add this line

const Bills = () => {
  const navigate = useNavigate();

const bills = [
  { id: 1, month: "Sep 2025", amount: "1230.00", dueDate: "12 Oct", status: "Pending" },
  { id: 2, month: "Sep 2025", amount: "1230.00", dueDate: "12 Oct", status: "Pending" },
  { id: 3, month: "Sep 2025", amount: "1230.00", dueDate: "12 Oct", status: "Pending" },
  { id: 4, month: "Sep 2025", amount: "1230.00", dueDate: "12 Oct", status: "Pending" },
];




    return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
        My Bills
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 dark:border-gray-700 rounded-md">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Month</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Amount</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Due Date</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Status</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill, index) => (
              <tr
                key={index}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{bill.month}</td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{bill.amount}</td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{bill.dueDate}</td>
                <td className="px-4 py-2 text-yellow-600 font-medium">{bill.status}</td>
                <td className="px-4 py-2">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                    onClick={() => navigate(`/dashboard/bills/${bill.id}`)} // ✅ Navigate to BillDetails page
                  >
                    View / Pay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-gray-700 dark:text-gray-300">
        <div className="flex items-center space-x-2">
          <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800">
            ← Previous
          </button>
          <button className="px-3 py-1 rounded bg-blue-600 text-white">1</button>
          <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800">2</button>
          <span>…</span>
          <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800">68</button>
          <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800">
            Next →
          </button>
        </div>
      </div>

      {/* Note */}
      <p className="mt-6 text-gray-700 dark:text-gray-300">
        <strong>Note:</strong> All bills are generated on the 1st of each month.
      </p>
    </div>
  );
};

export default Bills;