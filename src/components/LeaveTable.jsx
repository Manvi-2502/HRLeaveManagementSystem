import React from "react";
import { FaCheck, FaTimes } from "react-icons/fa";

function LeaveTable({ leaves, updateStatus }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 border-b pb-2">
        Leave Requests
      </h2>

      {leaves.length === 0 ? (
        <p className="text-center text-gray-500">
          No leave requests yet
        </p>
      ) : (
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead className="bg-indigo-50 text-indigo-700">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr
                key={leave.id}
                className="text-center border-t hover:bg-gray-50 transition"
              >
                <td className="p-3">{leave.name}</td>
                <td className="p-3">{leave.type}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${leave.status === "Pending" && "bg-yellow-100 text-yellow-700"}
                      ${leave.status === "Approved" && "bg-green-100 text-green-700"}
                      ${leave.status === "Rejected" && "bg-red-100 text-red-700"}
                    `}
                  >
                    {leave.status}
                  </span>
                </td>

                <td className="p-3">
                  {leave.status === "Pending" && (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => updateStatus(leave.id, "Approved")}
                        className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
                      >
                        <FaCheck />
                      </button>
                      <button
                        onClick={() => updateStatus(leave.id, "Rejected")}
                        className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LeaveTable;
