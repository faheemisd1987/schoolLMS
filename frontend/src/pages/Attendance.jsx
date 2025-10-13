import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaTimesCircle,
  FaChartBar,
  FaUserGraduate,
  FaClipboardList,
} from "react-icons/fa";

export default function Attendance() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) navigate("/login");
    else setUser(loggedUser);

    // Example attendance data (multiple classes per day)
    const saved = JSON.parse(localStorage.getItem("attendance")) || [
      {
        date: "2025-10-01",
        class: "Mathematics",
        status: "Present",
        reason: "",
      },
      {
        date: "2025-10-01",
        class: "Science",
        status: "Absent",
        reason: "Medical Leave",
      },
      {
        date: "2025-10-02",
        class: "English",
        status: "Present",
        reason: "",
      },
      {
        date: "2025-10-02",
        class: "Computer",
        status: "Present",
        reason: "",
      },
      {
        date: "2025-10-03",
        class: "Physics",
        status: "Absent",
        reason: "Family Function",
      },
      {
        date: "2025-10-04",
        class: "Chemistry",
        status: "Present",
        reason: "",
      },
      {
        date: "2025-10-05",
        class: "Mathematics",
        status: "Present",
        reason: "",
      },
    ];

    setAttendance(saved);
  }, [navigate]);

  // Summary Calculations
  const totalClasses = attendance.length;
  const presentDays = attendance.filter((a) => a.status === "Present").length;
  const absentDays = totalClasses - presentDays;
  const attendancePercentage = ((presentDays / totalClasses) * 100).toFixed(1);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white flex flex-col items-center py-10 relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-blue-700/30 rounded-full blur-3xl top-[-150px] left-[-100px]"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-purple-700/30 rounded-full blur-3xl bottom-[-120px] right-[-100px]"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      {/* Header */}
      <div className="relative z-10 w-[90%] max-w-6xl flex justify-between items-center mb-8">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
        >
          <FaArrowLeft /> Back
        </button>
        <h1 className="text-2xl font-bold">📅 Attendance Record</h1>
        <div></div>
      </div>

      {/* Student Info Card */}
      {user && (
        <motion.div
          className="relative z-10 w-[90%] max-w-5xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-6 backdrop-blur-md shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <FaUserGraduate className="text-4xl text-blue-400" />
              <div>
                <h2 className="text-xl font-semibold">
                  {user.name || "Ali Raza"}
                </h2>
                <p className="text-gray-300 text-sm">
                  ID:{" "}
                  <span className="font-medium">{user.id || "STU-1025"}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-8 text-sm">
              <div>
                <p className="text-gray-400">Class</p>
                <p className="font-semibold">10th Grade</p>
              </div>
              <div>
                <p className="text-gray-400">Section</p>
                <p className="font-semibold">A</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Summary */}
      <motion.div
        className="relative z-10 w-[90%] max-w-5xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 backdrop-blur-md shadow-xl flex flex-col md:flex-row justify-between items-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <FaChartBar className="text-3xl text-blue-400" />
          <div>
            <h2 className="text-lg font-semibold">Attendance Summary</h2>
            <p className="text-gray-300 text-sm">Month: October 2025</p>
          </div>
        </div>

        <div className="flex gap-6 text-center">
          <div>
            <p className="text-green-400 text-xl font-bold">{presentDays}</p>
            <p className="text-gray-300 text-sm">Classes Present</p>
          </div>
          <div>
            <p className="text-red-400 text-xl font-bold">{absentDays}</p>
            <p className="text-gray-300 text-sm">Classes Absent</p>
          </div>
          <div>
            <p
              className={`text-xl font-bold ${
                attendancePercentage >= 75
                  ? "text-green-400"
                  : attendancePercentage >= 50
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >
              {attendancePercentage}%
            </p>
            <p className="text-gray-300 text-sm">Attendance Rate</p>
          </div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <div className="relative z-10 w-[90%] max-w-5xl mb-8">
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${
              attendancePercentage >= 75
                ? "bg-green-500"
                : attendancePercentage >= 50
                ? "bg-yellow-400"
                : "bg-red-500"
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${attendancePercentage}%` }}
            transition={{ duration: 1.2 }}
          />
        </div>
        <p className="text-right text-xs text-gray-400 mt-1">
          Attendance Progress
        </p>
      </div>

      {/* Attendance Table */}
      <div className="relative z-10 w-[90%] max-w-6xl bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <FaClipboardList className="text-blue-400 text-xl" />
          <h2 className="text-lg font-semibold">Detailed Attendance Report</h2>
        </div>
        <table className="w-full text-sm text-gray-200">
          <thead className="border-b border-white/10 text-gray-300">
            <tr>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Class</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Absent Reason</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((day, i) => (
              <motion.tr
                key={i}
                whileHover={{
                  scale: 1.01,
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
                className="border-b border-white/10"
              >
                <td className="py-3 px-4">{day.date}</td>
                <td className="py-3 px-4">{day.class}</td>
                <td className="py-3 px-4 flex items-center gap-2">
                  {day.status === "Present" ? (
                    <>
                      <FaCheckCircle className="text-green-400" />
                      <span className="text-green-400 font-semibold">
                        Present
                      </span>
                    </>
                  ) : (
                    <>
                      <FaTimesCircle className="text-red-400" />
                      <span className="text-red-400 font-semibold">Absent</span>
                    </>
                  )}
                </td>
                <td className="py-3 px-4 text-gray-300 italic">
                  {day.reason || "-"}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="relative z-10 mt-10 text-gray-400 text-xs">
        © 2025 School LMS — Attendance Module
      </p>
    </div>
  );
}
