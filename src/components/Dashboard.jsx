import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function Dashboard({ leaves }) {
  const total = leaves.length;
  const approved = leaves.filter(l => l.status === "Approved").length;
  const pending = leaves.filter(l => l.status === "Pending").length;
  const rejected = leaves.filter(l => l.status === "Rejected").length;

  const statusData = [
    { name: "Approved", value: approved },
    { name: "Pending", value: pending },
    { name: "Rejected", value: rejected }
  ];

  const typeData = [
    { name: "Sick", value: leaves.filter(l => l.type === "Sick").length },
    { name: "Casual", value: leaves.filter(l => l.type === "Casual").length },
    { name: "Earned", value: leaves.filter(l => l.type === "Earned").length }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md space-y-6">
      <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
        HR Leave Analytics Dashboard
      </h2>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Requests" value={total} color="indigo" />
        <StatCard title="Approved" value={approved} color="green" />
        <StatCard title="Pending" value={pending} color="yellow" />
        <StatCard title="Rejected" value={rejected} color="red" />
      </div>

      {leaves.length === 0 ? (
        <p className="text-center text-gray-500">
          No analytics available yet
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* STATUS CHART */}
          <ChartCard title="Leave Status Overview">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#6366f1" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* TYPE CHART */}
          <ChartCard title="Leave Type Distribution">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={typeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" radius={[0,6,6,0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, color }) {
  const colors = {
    indigo: "text-indigo-600",
    green: "text-green-600",
    yellow: "text-yellow-600",
    red: "text-red-600"
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md text-center">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-3xl font-bold ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
      <h3 className="text-md font-semibold text-gray-600 mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default Dashboard;

