import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Assignments() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged) {
      navigate("/login");
      return;
    }
    setUser(logged);
  }, [navigate]);

  const handleBack = () => {
    if (!user) return;
    switch (user.role) {
      case "admin":
        navigate("/admin/dashboard");
        break;
      case "teacher":
        navigate("/teacher/dashboard");
        break;
      case "student":
        navigate("/student/dashboard");
        break;
      case "parent":
        navigate("/parent/dashboard");
        break;
      case "hr":
        navigate("/hr/dashboard");
        break;
      default:
        navigate("/");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white p-8 relative overflow-hidden">
      <motion.div
        className="absolute w-[400px] h-[400px] bg-blue-700/30 rounded-full blur-3xl top-[-100px] left-[-100px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">📝 Assignments</h1>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBack}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-800/30 transition-all"
          >
            ← Back to Dashboard
          </motion.button>
        </div>

        {/* Assignments Table */}
        <div className="overflow-x-auto bg-white/5 rounded-xl border border-white/10 p-4">
          <table className="w-full text-left text-gray-200">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-3">Assignment</th>
                <th className="p-3">Course</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-white/10 transition">
                <td className="p-3">Homework 1</td>
                <td className="p-3">Mathematics</td>
                <td className="p-3">2025-10-15</td>
                <td className="p-3">Pending</td>
              </tr>
              <tr className="hover:bg-white/10 transition">
                <td className="p-3">Lab Report</td>
                <td className="p-3">Science</td>
                <td className="p-3">2025-10-18</td>
                <td className="p-3">Completed</td>
              </tr>
              <tr className="hover:bg-white/10 transition">
                <td className="p-3">Essay</td>
                <td className="p-3">History</td>
                <td className="p-3">2025-10-20</td>
                <td className="p-3">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
