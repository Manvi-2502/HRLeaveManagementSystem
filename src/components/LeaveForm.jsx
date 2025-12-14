import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-toastify";

function LeaveForm({ addLeave }) {
  const [employee, setEmployee] = useState("");
  const [leaveType, setLeaveType] = useState("Sick");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [reason, setReason] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee || !startDate || !endDate || !reason) {
      toast.error("Please fill all fields");
      return;
    }

    addLeave({
      id: Date.now(),
      name: employee,
      type: leaveType,
      status: "Pending",
      startDate,
      endDate,
      reason
    });

    toast.success("Leave Applied Successfully");

    setEmployee("");
    setLeaveType("Sick");
    setStartDate(null);
    setEndDate(null);
    setReason("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 border-b pb-2">
        Apply for Leave
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-6 gap-4"
      >
        <input
          className="border p-2 rounded-md"
          placeholder="Employee Name"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
        />

        <select
          className="border p-2 rounded-md"
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
        >
          <option>Sick</option>
          <option>Casual</option>
          <option>Earned</option>
        </select>

        <DatePicker
          className="border p-2 rounded-md w-full"
          selected={startDate}
          onChange={setStartDate}
          placeholderText="Start Date"
        />

        <DatePicker
          className="border p-2 rounded-md w-full"
          selected={endDate}
          onChange={setEndDate}
          placeholderText="End Date"
        />

        <input
          className="border p-2 rounded-md"
          placeholder="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          Apply
        </button>
      </form>
    </div>
  );
}

export default LeaveForm;
