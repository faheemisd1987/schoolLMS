import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MdAlternateEmail } from "react-icons/md";
import { FaFingerprint, FaRegEye, FaEyeSlash } from "react-icons/fa";
import { ImAppleinc } from "react-icons/im";
import { FaXTwitter } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      setMessage("Invalid email or password");
      return;
    }
    setMessage("Login successful!");
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    if (setUser) setUser(user);
    setTimeout(() => {
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "teacher") navigate("/teacher/dashboard");
      else if (user.role === "student") navigate("/student/dashboard");
      else if (user.role === "parent") navigate("/parent/dashboard");
      else if (user.role === "hr") navigate("/hr/dashboard");
      else navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] relative overflow-hidden">
      {/* Animated background bubbles */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-blue-700/30 rounded-full blur-3xl top-[-100px] left-[-120px]"
        animate={{ y: [0, 40, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-120px]"
        animate={{ y: [0, -40, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/10 rounded-full"
          initial={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[90%] max-w-md p-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-2xl text-white hover:shadow-blue-700/40 transition-all"
      >
        <h1 className="text-3xl font-bold text-center mb-2">Welcome Back 👋</h1>
        <p className="text-sm text-center text-gray-300 mb-6">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-400 hover:text-blue-300 cursor-pointer underline transition"
          >
            Signup
          </span>
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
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

          {/* Password Field */}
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
            {showPassword ? (
              <FaEyeSlash
                className="absolute right-3 text-gray-400 cursor-pointer hover:text-white transition"
                onClick={togglePasswordVisibility}
              />
            ) : (
              <FaRegEye
                className="absolute right-3 text-gray-400 cursor-pointer hover:text-white transition"
                onClick={togglePasswordVisibility}
              />
            )}
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold shadow-lg shadow-blue-700/20"
          >
            Login
          </motion.button>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 my-4">
            <div className="h-[1px] bg-gray-700 w-1/3"></div>
            <span className="text-xs text-gray-400">Or continue with</span>
            <div className="h-[1px] bg-gray-700 w-1/3"></div>
          </div>

          {/* Social Buttons */}
          <div className="flex justify-center gap-5">
            {[ImAppleinc, FcGoogle, FaXTwitter].map((Icon, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.15, rotate: 3 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition"
              >
                <Icon className="text-xl" />
              </motion.button>
            ))}
          </div>

          {/* Message */}
          {message && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-4 text-center text-sm ${
                message === "Login successful!"
                  ? "text-green-400"
                  : "text-red-400"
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
