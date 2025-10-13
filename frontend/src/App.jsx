// src/App.jsx
import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/register";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Courses from "./pages/courses";
import Assignments from "./pages/Assignments";
import Attendance from "./pages/Attendance";
import FeeStatus from "./pages/Feestatus";

// Panels
import AdminDashboard from "./pages/panels/AdminDashboard";
import StudentDashboard from "./pages/panels/StudentDashboard";
import TeacherDashboard from "./pages/panels/TeacherDashboard";
import ParentDashboard from "./pages/panels/ParentDashboard";
import HRDashboard from "./pages/panels/HRDashboard";

// Admin Pages
import ManageUsers from "./pages/Admin/ManagerUsers";
import AdminUsers from "./pages/Admin/AdminUsers";

// Teacher Pages
import TeacherClasses from "./pages/panels/Teacher/TeacherClasses";
import TeacherClassStudents from "./pages/panels/Teacher/TeacherClassStudents";
import TeacherClassAssignments from "./pages/panels/Teacher/TeacherClassAssignments";

// Routes
import ProtectedRoute from "./pages/Routes/ProtectedRoute";
import NotAuthorized from "./pages/NotAuthorized";
import TeacherAssignmentSubmissions from "./pages/panels/Teacher/TeacherAssignmentSubmissions";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* ===== Public Routes ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* ===== General Dashboard ===== */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} setUser={setUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* ===== Common Pages ===== */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<FeeStatus />} />

        {/* ===== Admin Protected Routes ===== */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />

        {/* ===== Teacher Protected Routes ===== */}
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/classes"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherClasses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/classes/:id/students"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherClassStudents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/classes/:id/assignments"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherClassAssignments />
            </ProtectedRoute>
          }
        />

        {/* ===== Student Protected Routes ===== */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* ===== Parent Protected Routes ===== */}
        <Route
          path="/parent/dashboard"
          element={
            <ProtectedRoute allowedRoles={["parent"]}>
              <ParentDashboard />
            </ProtectedRoute>
          }
        />

        {/* ===== HR Protected Routes ===== */}
        <Route
          path="/hr/dashboard"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRDashboard />
            </ProtectedRoute>
          }
        />

        {/* ===== Error & Redirect ===== */}
        <Route path="/not-authorized" element={<NotAuthorized />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route
          path="/teacher/classes/:classId/assignments/:assignmentId/submissions"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherAssignmentSubmissions />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
