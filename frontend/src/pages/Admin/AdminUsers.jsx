// src/pages/Admin/AdminUsers.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserCog, FaTrash, FaArrowLeft } from "react-icons/fa";

export default function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "admin") {
      navigate("/login");
      return;
    }

    const stored = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(stored);
  }, [navigate]);

  const handleRoleChange = (email, newRole) => {
    const updated = users.map((u) =>
      u.email === email ? { ...u, role: newRole } : u
    );
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const handleDelete = (email) => {
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white relative overflow-hidden pb-12">
      {/* Background Circles */}
      <motion.div
        className="absolute w-[450px] h-[450px] bg-blue-700/30 rounded-full blur-3xl top-[-120px] left-[-120px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] bg-purple-700/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 w-[90%] max-w-5xl mx-auto pt-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FaUserCog className="text-blue-400" />
              User Management
            </h1>
            <p className="text-gray-300 text-sm mt-1">
              Manage, edit, or delete users and define their roles.
            </p>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg shadow-md transition"
          >
            <FaArrowLeft /> Back to Dashboard
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white/10 border border-white/10 rounded-2xl shadow-lg backdrop-blur-md">
          <table className="w-full text-left">
            <thead className="text-gray-200 border-b border-white/20">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <motion.tr
                  key={user.email}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-b border-white/10 hover:bg-white/10 transition"
                >
                  <td className="px-6 py-3">{user.name}</td>
                  <td className="px-6 py-3 text-gray-300">{user.email}</td>
                  <td className="px-6 py-3">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user.email, e.target.value)
                      }
                      className="bg-transparent border border-white/20 rounded-lg px-2 py-1 text-sm text-gray-200"
                    >
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="parent">Parent</option>
                      <option value="hr">HR</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <button
                      onClick={() => handleDelete(user.email)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm font-semibold transition"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <p className="text-center text-gray-400 mt-6">
            No users registered yet.
          </p>
        )}
      </div>
    </div>
  );
}
