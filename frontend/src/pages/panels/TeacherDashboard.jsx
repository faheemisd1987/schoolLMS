import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBookOpen, FaUserGraduate, FaClipboardList } from "react-icons/fa";
import DashboardLayout from "../../components/layout/DashboardLayout";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);

  // ✅ Validate teacher session
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);
  }, [navigate]);

  if (!teacher) return null;

  // ✅ Route helper (avoids accidental "/" redirects)
  const goTo = (path) => navigate(`/teacher${path}`);

  return (
    <DashboardLayout user={teacher}>
      {/* ====== Main Teacher Content ====== */}
      <div className="relative bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white p-6 rounded-2xl overflow-hidden shadow-lg border border-white/10 min-h-[85vh]">
        {/* Floating Background Effects */}
        <motion.div
          className="absolute w-[400px] h-[400px] bg-indigo-700/30 rounded-full blur-3xl top-[-100px] left-[-100px]"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ===== Header Section ===== */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-4 rounded-2xl shadow-lg shadow-purple-800/30 relative z-10"
        >
          <div>
            <h1 className="text-2xl font-bold">
              👨‍🏫 Welcome, {teacher?.name || "Teacher"}
            </h1>
            <p className="text-sm opacity-80">
              Manage your classes, students, and assignments
            </p>
          </div>

          {/* ✅ View Classes Button (fixed routing) */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => goTo("/classes")}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all backdrop-blur-sm"
          >
            <FaBookOpen /> View Classes
          </motion.button>
        </motion.div>

        {/* ===== Quick Stats ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaBookOpen className="text-2xl text-blue-200" />
              <div>
                <p className="text-xs text-gray-300">Courses Taught</p>
                <h3 className="text-lg font-semibold">4</h3>
              </div>
            </div>
          </motion.div>

          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaUserGraduate className="text-2xl text-green-200" />
              <div>
                <p className="text-xs text-gray-300">Students Enrolled</p>
                <h3 className="text-lg font-semibold">120</h3>
              </div>
            </div>
          </motion.div>

          <motion.div className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg">
            <div className="flex items-center gap-3">
              <FaClipboardList className="text-2xl text-yellow-200" />
              <div>
                <p className="text-xs text-gray-300">Pending Assignments</p>
                <h3 className="text-lg font-semibold">8</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
