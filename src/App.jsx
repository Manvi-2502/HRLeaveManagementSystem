import { useState } from "react";
import LeaveForm from "./components/LeaveForm";
import LeaveTable from "./components/LeaveTable";
import Dashboard from "./components/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [leaves, setLeaves] = useState([]);

  const addLeave = (leave) => {
    setLeaves([...leaves, leave]);
  };

  const updateStatus = (id, status) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status } : leave
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          HR Leave Management System
        </h1>

        <LeaveForm addLeave={addLeave} />

        <LeaveTable
          leaves={leaves}
          updateStatus={updateStatus}
        />

        <Dashboard leaves={leaves} />

      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
