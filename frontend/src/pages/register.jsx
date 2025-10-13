import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MdAlternateEmail } from "react-icons/md";
import { FaFingerprint, FaUser } from "react-icons/fa";
import { IoEye, IoEyeOff } from "react-icons/io5";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const [role, setRole] = useState(""); // ✅ moved inside component

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!/[!@#$%^&*]/.test(password)) {
      setMessage("Password must include a special character (!@#$%^&*)");
      setType("error");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((u) => u.email === email)) {
      setMessage("Email already registered");
      setType("error");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role: role.toLowerCase(),
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("Registered Successfully!");
    setType("success");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] relative overflow-hidden">
      {/* Floating background bubbles */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-blue-700/30 rounded-full blur-3xl top-[-120px] left-[-150px]"
        animate={{ y: [0, 30, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
        animate={{ y: [0, -40, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating dots */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/10 rounded-full"
          initial={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[90%] max-w-md p-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-2xl text-white hover:shadow-blue-700/40 transition-all"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account 🚀
        </h1>
        <p className="text-sm text-center text-gray-300 mb-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 hover:text-blue-300 cursor-pointer underline transition"
          >
            Login here
          </span>
        </p>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Username Field */}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <FaUser className="text-gray-300 text-lg" />
            <input
              type="text"
              placeholder="Enter username"
              className="bg-transparent w-full outline-none px-2 text-sm placeholder-gray-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email Field */}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <MdAlternateEmail className="text-gray-300 text-lg" />
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent w-full outline-none px-2 text-sm placeholder-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Field with toggle */}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-xl px-3 py-2 relative focus-within:ring-2 focus-within:ring-blue-500 transition">
            <FaFingerprint className="text-gray-300 text-lg" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="bg-transparent w-full outline-none px-2 text-sm placeholder-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="cursor-pointer text-gray-300 hover:text-white transition"
            >
              {showPassword ? (
                <IoEyeOff className="text-lg" />
              ) : (
                <IoEye className="text-lg" />
              )}
            </div>
          </div>

          {/* Role Selection */}
          <select
            className="bg-transparent border border-gray-700 text-gray-300 rounded-xl p-2 mt-2 w-full"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Role</option>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="parent">Parent</option>
            <option value="hr">HR</option>
            <option value="admin">Admin</option>
          </select>

          {/* Register Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold shadow-lg shadow-blue-700/20"
          >
            Register Now
          </motion.button>

          {/* Message */}
          {message && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-4 text-center text-sm ${
                type === "success" ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </motion.p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
