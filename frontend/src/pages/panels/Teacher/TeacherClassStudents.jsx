// src/pages/panels/Teacher/TeacherClassStudents.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { FaUserGraduate } from "react-icons/fa";
import Modal from "../../../components/common/Modal";

export default function TeacherClassStudents() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!logged || logged.role !== "teacher") {
      navigate("/login");
      return;
    }
    setTeacher(logged);

    // Example student list for the class
    setStudents([
      { id: 1, name: "Ali Khan", roll: "A01" },
      { id: 2, name: "Sara Ahmed", roll: "A02" },
      { id: 3, name: "Bilal Raza", roll: "A03" },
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
          <h1 className="text-2xl font-bold">🎓 Students in Class {id}</h1>
          <p className="text-sm opacity-80">View all enrolled students</p>
        </motion.div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {students.map((student) => (
            <motion.div
              key={student.id}
              className="p-5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg flex flex-col gap-2 cursor-pointer hover:bg-white/20"
              whileHover={{ scale: 1.03 }}
              onClick={() => {
                setSelectedStudent(student);
                setShowModal(true);
              }}
            >
              <div className="flex items-center gap-3">
                <FaUserGraduate className="text-2xl text-green-200" />
                <div>
                  <h2 className="text-lg font-semibold">{student.name}</h2>
                  <p className="text-sm opacity-80">Roll: {student.roll}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          selectedStudent ? `Update: ${selectedStudent.name}` : "Student Info"
        }
      >
        {selectedStudent && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ Student record updated!");
              setShowModal(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Roll No
              </label>
              <input
                type="text"
                defaultValue={selectedStudent.roll}
                disabled
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-white/20 text-gray-400 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Attendance (%)
              </label>
              <input
                type="number"
                defaultValue="92"
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Teacher Remarks
              </label>
              <textarea
                rows="3"
                placeholder="Enter your feedback..."
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring focus:ring-indigo-400 text-white"
              ></textarea>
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
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
}
