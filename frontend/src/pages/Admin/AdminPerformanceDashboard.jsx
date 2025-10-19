import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function AdminPerformanceDashboard() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [timeRange, setTimeRange] = useState("monthly");

  // Dummy Data — API Ready
  const classPerformance = [
    { name: "10A", avgMarks: 82 },
    { name: "9B", avgMarks: 76 },
    { name: "8C", avgMarks: 88 },
    { name: "7D", avgMarks: 79 },
  ];

  const teacherEfficiency = [
    { name: "Mr. Ali", score: 90 },
    { name: "Ms. Sara", score: 84 },
    { name: "Mr. Ahmed", score: 78 },
    { name: "Ms. Fatima", score: 92 },
  ];

  const topStudents = [
    { name: "Ahmed Raza", class: "10A", marks: 97 },
    { name: "Sara Khan", class: "9B", marks: 94 },
    { name: "Ali Hamza", class: "8C", marks: 92 },
    { name: "Maria Zain", class: "10A", marks: 91 },
  ];

  const attendanceData = [
    { name: "Present", value: 89 },
    { name: "Absent", value: 11 },
  ];

  const COLORS = ["#34d399", "#f87171"];

  const handleExport = () => {
    alert("Report Export (PDF/Excel) feature coming soon.");
  };

  return (
    <motion.div
      className="p-6 space-y-6 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">
          🧮 Admin Performance Dashboard
        </h1>
        <Button
          onClick={handleExport}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Class</option>
          <option value="10A">10A</option>
          <option value="9B">9B</option>
          <option value="8C">8C</option>
          <option value="7D">7D</option>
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
          <option value="History">History</option>
        </select>

        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
        </select>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Performance Chart */}
        <Card className="shadow-md">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-700">
              Class Average Marks
            </h2>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="avgMarks" fill="#3b82f6" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Teacher Efficiency */}
        <Card className="shadow-md">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-700">
              Teacher Efficiency Comparison
            </h2>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={teacherEfficiency}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Attendance and Top Students */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance */}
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

        {/* Top Students */}
        <Card className="shadow-md">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-700">
              Top Performing Students
            </h2>
          </CardHeader>
          <CardContent>
            <table className="w-full border text-left">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Marks (%)</th>
                </tr>
              </thead>
              <tbody>
                {topStudents.map((s, i) => (
                  <tr key={i} className="border-b hover:bg-gray-100">
                    <td className="p-3 font-medium">{s.name}</td>
                    <td className="p-3">{s.class}</td>
                    <td className="p-3 font-semibold text-green-600">
                      {s.marks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
