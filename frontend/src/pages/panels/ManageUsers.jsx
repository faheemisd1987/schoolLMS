// src/pages/panels/ManageUsers.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ManageUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Student",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(data);
  }, []);

  const handleAdd = () => {
    if (!form.name || !form.email || !form.password)
      return alert("All fields required");
    const newUser = { id: Date.now(), ...form };
    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setForm({ name: "", email: "", password: "", role: "Student" });
    alert("User added successfully!");
  };

  const handleDelete = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Manage Users</h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Add User Form */}
        <div className="bg-white/10 p-6 rounded-2xl mb-8">
          <h2 className="text-xl font-semibold mb-4">Add New User</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Full Name"
              className="p-2 rounded-lg bg-white/10 outline-none"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Email"
              type="email"
              className="p-2 rounded-lg bg-white/10 outline-none"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder="Password"
              type="password"
              className="p-2 rounded-lg bg-white/10 outline-none"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <select
              className="p-2 rounded-lg bg-white/10 outline-none"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option>Student</option>
              <option>Teacher</option>
              <option>Parent</option>
              <option>HR</option>
            </select>
          </div>
          <button
            onClick={handleAdd}
            className="mt-4 px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700"
          >
            Add User
          </button>
        </div>

        {/* Users Table */}
        <div className="bg-white/10 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-4">All Users</h2>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-300 border-b border-white/10">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-white/10">
                  <td className="py-2">{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="px-3 py-1 bg-red-600 rounded hover:bg-red-700 text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
