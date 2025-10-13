import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTachometerAlt,
  FaUsers,
  FaChalkboardTeacher,
  FaBook,
  FaUserGraduate,
  FaClipboardList,
} from "react-icons/fa";

export default function Sidebar({ role }) {
  const navigate = useNavigate();
  const lowerRole = role?.toLowerCase();

  // ✅ Role-Based Menu Items
  const menuItems = {
    admin: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: <FaTachometerAlt />,
      },
      { name: "Manage Users", path: "/manage-users", icon: <FaUsers /> },
      { name: "Courses", path: "/courses", icon: <FaBook /> },
      { name: "Assignments", path: "/assignments", icon: <FaClipboardList /> },
    ],
    teacher: [
      {
        name: "Dashboard",
        path: "/teacher/dashboard",
        icon: <FaTachometerAlt />,
      },
      { name: "My Classes", path: "/courses", icon: <FaBook /> },
      { name: "Attendance", path: "/attendance", icon: <FaClipboardList /> },
    ],
    student: [
      {
        name: "Dashboard",
        path: "/student/dashboard",
        icon: <FaTachometerAlt />,
      },
      { name: "Courses", path: "/courses", icon: <FaBook /> },
      { name: "Assignments", path: "/assignments", icon: <FaClipboardList /> },
      { name: "Fee Status", path: "/fees", icon: <FaUserGraduate /> },
    ],
    parent: [
      {
        name: "Dashboard",
        path: "/parent/dashboard",
        icon: <FaTachometerAlt />,
      },
      {
        name: "Child Progress",
        path: "/assignments",
        icon: <FaClipboardList />,
      },
      { name: "Attendance", path: "/attendance", icon: <FaClipboardList /> },
    ],
    hr: [
      { name: "Dashboard", path: "/hr/dashboard", icon: <FaTachometerAlt /> },
      { name: "Manage Staff", path: "/manage-users", icon: <FaUsers /> },
      { name: "Reports", path: "/attendance", icon: <FaClipboardList /> },
    ],
  };

  const links = menuItems[lowerRole] || [];

  return (
    <motion.aside
      className="w-64 bg-blue-900/40 backdrop-blur-lg border-r border-blue-700/30 p-4 flex flex-col shadow-lg"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo / Title */}
      <div
        className="text-center mb-6 cursor-pointer"
        onClick={() => navigate(`/${lowerRole}/dashboard`)}
      >
        <h1 className="text-2xl font-bold text-blue-100">LMS Panel</h1>
        <p className="text-xs text-blue-300 opacity-80 capitalize">
          {role} Portal
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {links.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-blue-200 hover:bg-blue-700/40"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-6 text-center text-xs text-blue-300 opacity-70">
        © 2025 School LMS
      </div>
    </motion.aside>
  );
}
