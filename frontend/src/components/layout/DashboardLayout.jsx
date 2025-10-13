import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import RoleMenu from "../RoleMenu";

export default function DashboardLayout({ user, children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const goDashboard = () => {
    const role = user?.role?.toLowerCase();
    if (role === "admin") navigate("/admin/dashboard");
    else if (role === "teacher") navigate("/teacher/dashboard");
    else if (role === "student") navigate("/student/dashboard");
    else if (role === "parent") navigate("/parent/dashboard");
    else if (role === "hr") navigate("/hr/dashboard");
    else navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white flex flex-col">
      {/* ====== Topbar ====== */}
      <motion.div
        className="flex justify-between items-center px-6 py-4 bg-blue-700/40 backdrop-blur-md shadow-lg"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-lg font-semibold">
          {user?.role?.toUpperCase()} Panel
        </h2>
        <div className="flex items-center gap-3">
          <motion.button
            onClick={goDashboard}
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-medium transition"
          >
            Back to Dashboard
          </motion.button>
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-xl text-sm font-medium transition"
          >
            Logout
          </motion.button>
        </div>
      </motion.div>

      {/* ====== Main Layout (Sidebar + Content) ====== */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-blue-900/40 border-r border-white/10 p-4 backdrop-blur-lg">
          <RoleMenu role={user?.role?.toLowerCase()} />
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
