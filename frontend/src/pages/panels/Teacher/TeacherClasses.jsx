// src/pages/panels/TeacherClasses.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUsers, FaClipboardList } from "react-icons/fa";
import DashboardLayout from "../../../components/layout/DashboardLayout";

export default function TeacherClasses() {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [classes, setClasses] = useState([]);

  // Load teacher and classes
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);

    // Example classes (replace with API call)
    setClasses([
      { id: 1, name: "Math 101", students: 30, assignments: 5 },
      { id: 2, name: "Physics 201", students: 25, assignments: 3 },
      { id: 3, name: "Chemistry 301", students: 28, assignments: 4 },
    ]);
  }, [navigate]);

  if (!teacher) return null;

  return (
    <DashboardLayout user={teacher}>
      <div className="relative w-full min-h-screen p-6 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white rounded-2xl overflow-hidden">
        {/* Floating background circles */}
        <motion.div
          className="absolute w-[400px] h-[400px] bg-indigo-700/30 rounded-full blur-3xl top-[-100px] left-[-100px] z-0"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-100px] z-0"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 rounded-2xl shadow-lg shadow-purple-800/30 relative z-10"
        >
          <div>
            <h1 className="text-2xl font-bold">📚 Your Classes</h1>
            <p className="text-sm opacity-80">
              Click to view students or assignments
            </p>
          </div>
        </motion.div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {classes.map((cls) => (
            <motion.div
              key={cls.id}
              className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg flex flex-col justify-between"
              whileHover={{ scale: 1.03 }}
            >
              <div>
                <h2 className="text-lg font-semibold">{cls.name}</h2>
                <p className="text-sm opacity-80 mt-1">
                  Students: {cls.students} | Assignments: {cls.assignments}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() =>
                    navigate(`/teacher/classes/${cls.id}/students`)
                  }
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm font-medium transition w-full sm:w-auto"
                >
                  <FaUsers /> View Students
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() =>
                    navigate(`/teacher/classes/${cls.id}/assignments`)
                  }
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl text-sm font-medium transition w-full sm:w-auto"
                >
                  <FaClipboardList /> View Assignments
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
