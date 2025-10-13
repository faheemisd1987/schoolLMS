import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { FaClipboardList, FaChartBar, FaFileAlt } from "react-icons/fa";
import Modal from "../../../components/common/Modal";

export default function TeacherClassAssignments() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);

    // Example assignments (static for now)
    setAssignments([
      {
        id: 1,
        title: "Homework 1",
        due: "2025-10-20",
        marks: 50,
        description: "Complete exercises from Chapter 2 (pages 15-18).",
        submissions: 22,
        averageScore: 42,
        pending: 8,
      },
      {
        id: 2,
        title: "Lab Report",
        due: "2025-10-25",
        marks: 30,
        description: "Prepare and submit your lab report on Newton’s Laws.",
        submissions: 18,
        averageScore: 26,
        pending: 12,
      },
      {
        id: 3,
        title: "Project Draft",
        due: "2025-10-30",
        marks: 100,
        description: "Submit the initial draft of your final science project.",
        submissions: 25,
        averageScore: 85,
        pending: 5,
      },
    ]);
  }, [navigate]);

  if (!teacher) return null;

  return (
    <DashboardLayout user={teacher}>
      <div className="relative w-full min-h-screen p-6 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white rounded-2xl overflow-hidden">
        {/* Floating background visuals */}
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
          <h1 className="text-2xl font-bold">📝 Assignments for Class {id}</h1>
          <p className="text-sm opacity-80">
            Manage, edit, and track student submissions
          </p>
        </motion.div>

        {/* Assignments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {assignments.map((assign) => (
            <motion.div
              key={assign.id}
              className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg flex flex-col justify-between cursor-pointer hover:bg-white/20 transition-all"
              whileHover={{ scale: 1.03 }}
            >
              <div
                onClick={() => {
                  setSelectedAssignment(assign);
                  setShowModal(true);
                }}
              >
                <div className="flex items-center gap-3">
                  <FaClipboardList className="text-2xl text-yellow-200" />
                  <div>
                    <h2 className="text-lg font-semibold">{assign.title}</h2>
                    <p className="text-sm opacity-80">Due: {assign.due}</p>
                  </div>
                </div>
                <p className="text-sm opacity-70 mt-2 line-clamp-2">
                  {assign.description}
                </p>
              </div>

              {/* Stats Footer */}
              <div className="mt-3 text-xs opacity-80">
                <div className="flex justify-between">
                  <span>Marks: {assign.marks}</span>
                  <span>Submissions: {assign.submissions}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span>Avg Score: {assign.averageScore}%</span>
                  <span>Pending: {assign.pending}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() =>
                    navigate(
                      `/teacher/classes/${id}/assignments/${assign.id}/submissions`
                    )
                  }
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-semibold transition w-1/2"
                >
                  <FaFileAlt /> View Submissions
                </button>
                <button
                  onClick={() => {
                    setSelectedAssignment(assign);
                    setShowModal(true);
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-xs font-semibold transition w-1/2"
                >
                  <FaChartBar /> Edit
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Editing */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          selectedAssignment
            ? `Edit Assignment: ${selectedAssignment.title}`
            : "Assignment Details"
        }
      >
        {selectedAssignment && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ Assignment updated successfully!");
              setShowModal(false);
            }}
            className="space-y-4 text-white"
          >
            <div>
              <label className="block text-sm text-gray-300 mb-1">Title</label>
              <input
                type="text"
                defaultValue={selectedAssignment.title}
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Description
              </label>
              <textarea
                defaultValue={selectedAssignment.description}
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white h-24 resize-none"
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-300 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  defaultValue={selectedAssignment.due}
                  className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-300 mb-1">
                  Max Marks
                </label>
                <input
                  type="number"
                  defaultValue={selectedAssignment.marks}
                  className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
}
