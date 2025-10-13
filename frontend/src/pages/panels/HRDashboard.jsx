import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaClipboardCheck,
  FaMoneyBillWave,
  FaSignOutAlt,
} from "react-icons/fa";

export default function HRDashboard() {
  const navigate = useNavigate();
  const [hr, setHR] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "hr") {
      navigate("/login");
      return;
    }
    setHR(logged);
  }, [navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // Back to Dashboard
  const handleBack = () => {
    navigate("/hr/dashboard");
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white p-8 relative overflow-hidden">
      {/* Animated Background Circles */}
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

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 rounded-2xl shadow-lg shadow-blue-800/30"
      >
        <div>
          <h1 className="text-2xl font-bold">
            🏢 Welcome, {hr?.name || "HR Manager"}
          </h1>
          <p className="text-sm opacity-80">
            Manage staff, attendance, and payroll
          </p>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all backdrop-blur-sm"
          >
            Back to Dashboard
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all"
          >
            <FaSignOutAlt /> Logout
          </motion.button>
        </div>
      </motion.div>

      {/* HR Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg"
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center gap-3">
            <FaUsers className="text-2xl text-blue-300" />
            <div>
              <p className="text-xs text-gray-300">Total Employees</p>
              <h3 className="text-lg font-semibold">35</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg"
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center gap-3">
            <FaClipboardCheck className="text-2xl text-green-300" />
            <div>
              <p className="text-xs text-gray-300">Attendance Rate</p>
              <h3 className="text-lg font-semibold">97%</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg"
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center gap-3">
            <FaMoneyBillWave className="text-2xl text-yellow-300" />
            <div>
              <p className="text-xs text-gray-300">Payroll Processed</p>
              <h3 className="text-lg font-semibold">Rs. 1.2M</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
