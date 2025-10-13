import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaChartLine,
  FaUserGraduate,
  FaMoneyBillWave,
  FaCalendarCheck,
} from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) navigate("/login");
    else setUser(loggedUser);
  }, [navigate]);

  // Example student performance data
  const progressData = [
    { subject: "Math", marks: 88 },
    { subject: "Science", marks: 75 },
    { subject: "English", marks: 92 },
    { subject: "Computer", marks: 85 },
    { subject: "Urdu", marks: 70 },
  ];

  const average = Math.round(
    progressData.reduce((a, b) => a + b.marks, 0) / progressData.length
  );

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white flex flex-col items-center py-10 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-blue-700/30 rounded-full blur-3xl top-[-150px] left-[-100px]"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-purple-700/30 rounded-full blur-3xl bottom-[-120px] right-[-100px]"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      {/* Header */}
      <div className="relative z-10 w-[90%] max-w-6xl flex justify-between items-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold">
          🎓 Welcome, {user?.name || "Student"}
        </h1>
        <button
          onClick={() => {
            localStorage.removeItem("loggedInUser");
            navigate("/login");
          }}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl text-sm font-semibold transition"
        >
          Logout
        </button>
      </div>

      {/* Quick Stats Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 w-[90%] max-w-6xl">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl cursor-pointer"
          onClick={() => navigate("/courses")}
        >
          <FaBookOpen className="text-3xl text-blue-400 mb-3" />
          <h3 className="text-lg font-semibold">Courses</h3>
          <p className="text-gray-300 text-sm">View enrolled subjects</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl cursor-pointer"
          onClick={() => navigate("/assignments")}
        >
          <FaUserGraduate className="text-3xl text-green-400 mb-3" />
          <h3 className="text-lg font-semibold">Assignments</h3>
          <p className="text-gray-300 text-sm">Track your submissions</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl cursor-pointer"
          onClick={() => navigate("/attendance")}
        >
          <FaCalendarCheck className="text-3xl text-yellow-400 mb-3" />
          <h3 className="text-lg font-semibold">Attendance</h3>
          <p className="text-gray-300 text-sm">View daily attendance</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl cursor-pointer"
          onClick={() => navigate("/fees")}
        >
          <FaMoneyBillWave className="text-3xl text-purple-400 mb-3" />
          <h3 className="text-lg font-semibold">Fee Status</h3>
          <p className="text-gray-300 text-sm">Check your payments</p>
        </motion.div>
      </div>

      {/* 📊 Student Progress Section */}
      <motion.div
        className="relative z-10 w-[90%] max-w-6xl bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <FaChartLine className="text-blue-400 text-2xl" />
          <h2 className="text-xl font-semibold">Academic Progress</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <p className="text-sm text-gray-300 mb-3">
              Your overall performance this semester:
            </p>
            <h3 className="text-4xl font-bold mb-3">
              {average}%{" "}
              <span
                className={`text-sm ml-2 ${
                  average >= 85
                    ? "text-green-400"
                    : average >= 70
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {average >= 85
                  ? "Excellent"
                  : average >= 70
                  ? "Good"
                  : "Needs Improvement"}
              </span>
            </h3>
            <p className="text-gray-400 text-sm">
              Keep working hard to maintain or improve your academic score!
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData}>
                <XAxis dataKey="subject" stroke="#ccc" />
                <YAxis domain={[0, 100]} stroke="#ccc" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderRadius: "10px",
                    border: "1px solid #334155",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Legend />
                <Bar dataKey="marks" fill="#60a5fa" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      <p className="relative z-10 mt-10 text-gray-400 text-xs">
        © 2025 School LMS — Dashboard
      </p>
    </div>
  );
}
