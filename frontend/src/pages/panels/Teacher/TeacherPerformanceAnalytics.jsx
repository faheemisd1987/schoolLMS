// src/pages/panels/Teacher/TeacherPerformanceAnalytics.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

const TeacherPerformanceAnalytics = () => {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  // Dummy data placeholders (API ready)
  const performanceData = [
    { date: "Sept 01", marks: 75 },
    { date: "Sept 05", marks: 82 },
    { date: "Sept 10", marks: 68 },
    { date: "Sept 15", marks: 90 },
    { date: "Sept 20", marks: 88 },
    { date: "Sept 25", marks: 94 },
  ];

  const attendanceData = [
    { name: "Present", value: 85 },
    { name: "Absent", value: 15 },
  ];

  const assignments = [
    { title: "Math Quiz 1", date: "Sept 05", marks: 82 },
    { title: "Science Lab", date: "Sept 10", marks: 75 },
    { title: "English Essay", date: "Sept 15", marks: 90 },
    { title: "Geography Test", date: "Sept 20", marks: 88 },
  ];

  const COLORS = ["#34d399", "#f87171"];

  const handleExportReport = () => {
    alert("Report export feature coming soon (PDF generation + API data).");
  };

  return (
    <motion.div
      className="p-6 space-y-6 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">
          📊 Student Performance Analytics
        </h1>
        <Button
          onClick={handleExportReport}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Class</option>
          <option value="10A">10A</option>
          <option value="9B">9B</option>
          <option value="8C">8C</option>
        </select>

        <select
          value={selectedStudent}
          onChange={(e) => setSelectedStudent(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Student</option>
          <option value="John Doe">John Doe</option>
          <option value="Sarah Khan">Sarah Khan</option>
          <option value="Ali Raza">Ali Raza</option>
        </select>

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Subject</option>
          <option value="Math">Math</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
        </select>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <Card className="shadow-md">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-700">
              Performance Over Time
            </h2>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="marks"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="shadow-md">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-700">
              Attendance Overview
            </h2>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendanceData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {attendanceData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Assignments Table */}
      <Card className="shadow-md">
        <CardHeader>
          <h2 className="text-xl font-semibold text-gray-700">
            Recent Assignments
          </h2>
        </CardHeader>
        <CardContent>
          <table className="w-full border text-left">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Date</th>
                <th className="p-3">Marks</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a, i) => (
                <tr key={i} className="border-b hover:bg-gray-100">
                  <td className="p-3">{a.title}</td>
                  <td className="p-3">{a.date}</td>
                  <td className="p-3 font-semibold text-blue-700">{a.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TeacherPerformanceAnalytics;
