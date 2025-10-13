import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserEdit, FaTrash } from "react-icons/fa";

export default function ManageUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "" });
  const [admin, setAdmin] = useState(null);

  // Load users + current admin
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged) {
      navigate("/login");
      return;
    }
    setAdmin(logged);

    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(allUsers);
  }, [navigate]);

  // Edit handler
  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role });
  };

  // Save edit
  const handleSaveEdit = () => {
    const updatedUsers = users.map((u) =>
      u.email === editingUser.email ? { ...u, ...formData } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setEditingUser(null);
  };

  // Delete handler
  const handleDelete = (email) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updatedUsers = users.filter((u) => u.email !== email);
      setUsers(updatedUsers);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
  };

  // Back to dashboard (based on stored returnDashboard or role)
  const handleBack = () => {
    const returnDashboard =
      localStorage.getItem("returnDashboard") ||
      (admin && admin.role === "admin"
        ? "/admin/dashboard"
        : admin.role === "teacher"
        ? "/teacher/dashboard"
        : admin.role === "student"
        ? "/student/dashboard"
        : admin.role === "parent"
        ? "/parent/dashboard"
        : admin.role === "hr"
        ? "/hr/dashboard"
        : "/");
    navigate(returnDashboard);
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
          <h1 className="text-3xl font-bold">👥 Manage Users</h1>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBack}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-800/30 transition-all"
          >
            <span className="text-white">← Back to Dashboard</span>
          </motion.button>
        </div>

        {users.length === 0 ? (
          <p className="text-center text-gray-300 mt-10">
            No users found. Please add some users.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-white/10 bg-white/5 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-white/10 text-left text-gray-200">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <motion.tr
                    key={user.email}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-white/10 hover:bg-white/10 transition"
                  >
                    <td className="p-3">{user.name}</td>
                    <td className="p-3 text-gray-300">{user.email}</td>
                    <td className="p-3 capitalize">{user.role}</td>
                    <td className="p-3 text-center flex justify-center gap-3">
                      <button
                        onClick={() => handleEdit(user)}
                        className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                      >
                        <FaUserEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(user.email)}
                        className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/10 border border-white/20 rounded-2xl p-6 w-[90%] max-w-md text-white shadow-xl"
          >
            <h2 className="text-xl font-semibold mb-4">Edit User</h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-transparent border border-gray-500 rounded-lg p-2 text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-transparent border border-gray-500 rounded-lg p-2 text-sm"
              />
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full bg-transparent border border-gray-500 rounded-lg p-2 text-sm capitalize"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="parent">Parent</option>
                <option value="hr">HR</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setEditingUser(null)}
                className="px-3 py-2 bg-gray-600 rounded-lg hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-3 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
