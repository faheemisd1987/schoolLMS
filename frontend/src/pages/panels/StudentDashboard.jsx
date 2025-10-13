import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBook, FaClipboardCheck, FaCalendarAlt } from "react-icons/fa";
import DashboardLayout from "../../components/layout/DashboardLayout";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "student") {
      navigate("/login");
      return;
    }
    setStudent(logged);
  }, [navigate]);

  if (!student) return null;

  return (
    <DashboardLayout user={student}>
      <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white p-8 relative overflow-hidden">
        {/* Floating Animated Circles */}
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
          className="mb-8 flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-2xl shadow-lg shadow-blue-800/30"
        >
          <div>
            <h1 className="text-2xl font-bold">
              🎓 Welcome, {student?.name || "Student"}
            </h1>
            <p className="text-sm opacity-80">
              View your courses, attendance, and assignments
            </p>
          </div>

          {/* View Courses Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/courses")}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all backdrop-blur-sm"
          >
            <FaBook /> View Courses
          </motion.button>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaBook className="text-2xl text-blue-200" />
              <div>
                <p className="text-xs text-gray-300">Enrolled Courses</p>
                <h3 className="text-lg font-semibold">5</h3>
              </div>
            </div>
          </motion.div>

          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaClipboardCheck className="text-2xl text-green-200" />
              <div>
                <p className="text-xs text-gray-300">Assignments Completed</p>
                <h3 className="text-lg font-semibold">12</h3>
              </div>
            </div>
          </motion.div>

          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/6 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-2xl text-yellow-200" />
              <div>
                <p className="text-xs text-gray-300">Attendance</p>
                <h3 className="text-lg font-semibold">92%</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
