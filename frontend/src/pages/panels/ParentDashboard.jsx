import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [parent, setParent] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "parent") {
      navigate("/login");
      return;
    }
    setParent(logged);
  }, [navigate]);

  const dashboardItems = [
    {
      title: "Children",
      value: "2 Enrolled",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Fee Status",
      value: "1 Pending",
      color: "from-yellow-500 to-amber-600",
    },
    {
      title: "Attendance",
      value: "96% Avg",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Messages",
      value: "2 New Alerts",
      color: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <DashboardLayout user={parent} role="Parent">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardItems.map((item, i) => (
          <div
            key={i}
            className={`p-6 rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
          >
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-2xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
