// src/pages/panels/Teacher/TeacherAssignmentSubmissions.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaDownload,
  FaCommentDots,
} from "react-icons/fa";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Modal from "../../../components/common/Modal";

export default function TeacherAssignmentSubmissions() {
  const { classId, assignmentId } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);

    // Example static submissions (mock data)
    setSubmissions([
      {
        id: 1,
        studentName: "Ali Khan",
        submittedAt: "2025-10-12",
        file: "homework1_ali.pdf",
        marks: null,
        status: "Pending",
        feedback: "",
      },
      {
        id: 2,
        studentName: "Sara Ahmed",
        submittedAt: "2025-10-11",
        file: "homework1_sara.pdf",
        marks: 45,
        status: "Graded",
        feedback: "Well written and structured!",
      },
      {
        id: 3,
        studentName: "Usman Tariq",
        submittedAt: "Late Submission",
        file: "homework1_usman.pdf",
        marks: null,
        status: "Late",
        feedback: "",
      },
    ]);
  }, [navigate]);

  if (!teacher) return null;

  return (
    <DashboardLayout user={teacher}>
      <div className="relative w-full min-h-screen p-6 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white rounded-2xl overflow-hidden">
        {/* Background Effects */}
        <motion.div
          className="absolute w-[400px] h-[400px] bg-indigo-700/30 rounded-full blur-3xl top-[-100px] left-[-100px]"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] bg-purple-700/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        {/* Header */}
        <div className="relative z-10 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 rounded-2xl shadow-lg shadow-purple-800/30">
          <h1 className="text-2xl font-bold">
            📘 Submissions for Assignment #{assignmentId}
          </h1>
          <button
            onClick={() => navigate(`/teacher/classes/${classId}/assignments`)}
            className="text-sm px-4 py-2 bg-gray-700 hover:bg-gray-800 rounded-lg transition"
          >
            ← Back to Assignments
          </button>
        </div>

        {/* Summary */}
        <div className="relative z-10 mb-4 flex flex-wrap items-center gap-4 bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-md">
          <p className="text-sm opacity-80">
            Total Students: <span className="font-semibold text-white">30</span>
          </p>
          <p className="text-sm opacity-80">
            Submitted: <span className="font-semibold text-green-400">25</span>
          </p>
          <p className="text-sm opacity-80">
            Pending: <span className="font-semibold text-yellow-400">5</span>
          </p>
        </div>

        {/* Submissions Table */}
        <div className="relative z-10 overflow-x-auto bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 shadow-lg">
          <table className="w-full text-sm text-left text-white">
            <thead className="text-xs uppercase bg-white/10 border-b border-white/20">
              <tr>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Submission Date</th>
                <th className="px-6 py-3">File</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Marks</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-white/10 hover:bg-white/10 transition"
                >
                  <td className="px-6 py-4 font-medium">{sub.studentName}</td>
                  <td className="px-6 py-4">
                    {sub.submittedAt === "Late Submission" ? (
                      <span className="text-yellow-400 flex items-center gap-1">
                        <FaClock /> Late
                      </span>
                    ) : (
                      sub.submittedAt
                    )}
                  </td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <FaFileAlt /> {sub.file}
                  </td>
                  <td className="px-6 py-4">
                    {sub.status === "Graded" ? (
                      <span className="text-green-400 flex items-center gap-1">
                        <FaCheckCircle /> Graded
                      </span>
                    ) : sub.status === "Late" ? (
                      <span className="text-yellow-400 flex items-center gap-1">
                        <FaClock /> Late
                      </span>
                    ) : (
                      <span className="text-gray-300 flex items-center gap-1">
                        <FaTimesCircle /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {sub.marks ? `${sub.marks}/50` : "-"}
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <button
                      onClick={() => {
                        setSelectedSubmission(sub);
                        setShowGradeModal(true);
                      }}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-semibold"
                    >
                      Grade
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSubmission(sub);
                        setShowFeedbackModal(true);
                      }}
                      className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <FaCommentDots /> Feedback
                    </button>
                    <button
                      onClick={() => alert("📥 File downloaded")}
                      className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <FaDownload /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Grade Modal */}
        <Modal
          isOpen={showGradeModal}
          onClose={() => setShowGradeModal(false)}
          title={`Grade Submission - ${selectedSubmission?.studentName || ""}`}
        >
          {selectedSubmission && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  `✅ ${selectedSubmission.studentName} graded successfully!`
                );
                setShowGradeModal(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm text-gray-300 mb-1">
                  Marks
                </label>
                <input
                  type="number"
                  placeholder="Enter marks (out of 50)"
                  className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:ring focus:ring-indigo-400"
                  required
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowGradeModal(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
                >
                  Submit Grade
                </button>
              </div>
            </form>
          )}
        </Modal>

        {/* Feedback Modal */}
        <Modal
          isOpen={showFeedbackModal}
          onClose={() => setShowFeedbackModal(false)}
          title={`Feedback for ${selectedSubmission?.studentName || ""}`}
        >
          {selectedSubmission && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("✅ Feedback submitted successfully!");
                setShowFeedbackModal(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm text-gray-300 mb-1">
                  Feedback Message
                </label>
                <textarea
                  placeholder="Enter detailed feedback..."
                  className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white h-28 resize-none focus:ring focus:ring-indigo-400"
                  required
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold"
                >
                  Send Feedback
                </button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}
