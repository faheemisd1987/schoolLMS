import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaBook,
  FaClipboardList,
  FaChalkboardTeacher,
  FaMoneyBill,
  FaUserGraduate,
  FaUserTie,
  FaHome,
} from "react-icons/fa";

export default function RoleMenu({ role }) {
  const navigate = useNavigate();

  // ✅ Define menu items for each role
  const menus = {
    admin: [
      { label: "Dashboard Home", icon: <FaHome />, path: "/admin/dashboard" },
      { label: "Manage Users", icon: <FaUsers />, path: "/manage-users" },
      { label: "Courses", icon: <FaBook />, path: "/courses" },
      { label: "Assignments", icon: <FaClipboardList />, path: "/assignments" },
      { label: "Attendance", icon: <FaClipboardList />, path: "/attendance" },
      { label: "Fee Status", icon: <FaMoneyBill />, path: "/fees" },
    ],
    teacher: [
      { label: "Dashboard Home", icon: <FaHome />, path: "/teacher/dashboard" },
      {
        label: "My Classes",
        icon: <FaChalkboardTeacher />,
        path: "/teacher/classes",
      },
      { label: "Assignments", icon: <FaClipboardList />, path: "/assignments" },
      { label: "Attendance", icon: <FaClipboardList />, path: "/attendance" },
    ],
    student: [
      { label: "Dashboard Home", icon: <FaHome />, path: "/student/dashboard" },
      { label: "Courses", icon: <FaBook />, path: "/courses" },
      { label: "Assignments", icon: <FaClipboardList />, path: "/assignments" },
      { label: "Attendance", icon: <FaClipboardList />, path: "/attendance" },
      { label: "Fee Status", icon: <FaMoneyBill />, path: "/fees" },
    ],
    parent: [
      { label: "Dashboard Home", icon: <FaHome />, path: "/parent/dashboard" },
      {
        label: "Child Progress",
        icon: <FaUserGraduate />,
        path: "/parent/child-progress",
      },
      { label: "Fee Status", icon: <FaMoneyBill />, path: "/fees" },
      { label: "Attendance", icon: <FaClipboardList />, path: "/attendance" },
    ],
    hr: [
      { label: "Dashboard Home", icon: <FaHome />, path: "/hr/dashboard" },
      { label: "Manage Staff", icon: <FaUserTie />, path: "/hr/manage-staff" },
      { label: "Payroll", icon: <FaMoneyBill />, path: "/hr/payroll" },
      { label: "Attendance", icon: <FaClipboardList />, path: "/attendance" },
    ],
  };

  const roleMenus = menus[role?.toLowerCase()] || [];

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full md:w-64 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-5 space-y-4"
    >
      <h2 className="text-lg font-semibold mb-3 border-b border-white/10 pb-2 text-center">
        {role?.toUpperCase()} MENU
      </h2>

      {roleMenus.map((item, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(item.path)}
          className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-blue-600/40 rounded-xl transition-all"
        >
          <span className="text-lg">{item.icon}</span>
          {item.label}
        </motion.button>
      ))}
    </motion.div>
  );
}
