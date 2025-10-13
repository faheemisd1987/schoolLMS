import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaCreditCard,
  FaUserGraduate,
  FaChartPie,
  FaFileInvoiceDollar,
} from "react-icons/fa";

export default function FeeStatus() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [fees, setFees] = useState([]);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) navigate("/login");
    else setUser(loggedUser);

    // Example Fee Data
    const saved = JSON.parse(localStorage.getItem("fees")) || [
      {
        month: "August 2025",
        amount: 10000,
        paid: 10000,
        dueDate: "2025-08-10",
        status: "Paid",
      },
      {
        month: "September 2025",
        amount: 10000,
        paid: 7000,
        dueDate: "2025-09-10",
        status: "Pending",
      },
      {
        month: "October 2025",
        amount: 10000,
        paid: 0,
        dueDate: "2025-10-10",
        status: "Overdue",
      },
    ];
    setFees(saved);
  }, [navigate]);

  const totalFee = fees.reduce((acc, f) => acc + f.amount, 0);
  const totalPaid = fees.reduce((acc, f) => acc + f.paid, 0);
  const remaining = totalFee - totalPaid;
  const progress = ((totalPaid / totalFee) * 100).toFixed(1);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white flex flex-col items-center py-10 relative overflow-hidden">
      {/* Background animation */}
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
        <h1 className="text-2xl font-bold">💳 Fee Status</h1>
        <div></div>
      </div>

      {/* Student Info */}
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

      {/* Fee Summary */}
      <motion.div
        className="relative z-10 w-[90%] max-w-5xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 backdrop-blur-md shadow-xl grid grid-cols-1 sm:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <FaChartPie className="text-3xl text-blue-400" />
          <div>
            <p className="text-gray-300 text-sm">Total Fee</p>
            <p className="text-lg font-semibold">PKR {totalFee}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FaCreditCard className="text-3xl text-green-400" />
          <div>
            <p className="text-gray-300 text-sm">Paid</p>
            <p className="text-lg font-semibold">PKR {totalPaid}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FaFileInvoiceDollar className="text-3xl text-yellow-400" />
          <div>
            <p className="text-gray-300 text-sm">Remaining</p>
            <p className="text-lg font-semibold">PKR {remaining}</p>
          </div>
        </div>
      </motion.div>

      {/* Fee Progress */}
      <div className="relative z-10 w-[90%] max-w-5xl mb-8">
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${
              progress >= 75
                ? "bg-green-500"
                : progress >= 50
                ? "bg-yellow-400"
                : "bg-red-500"
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2 }}
          />
        </div>
        <p className="text-right text-xs text-gray-400 mt-1">
          {progress}% Fee Paid
        </p>
      </div>

      {/* Fee Table */}
      <div className="relative z-10 w-[90%] max-w-6xl bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <FaFileInvoiceDollar className="text-blue-400 text-xl" />
          <h2 className="text-lg font-semibold">Monthly Fee Record</h2>
        </div>

        <table className="w-full text-sm text-gray-200">
          <thead className="border-b border-white/10 text-gray-300">
            <tr>
              <th className="py-3 px-4 text-left">Month</th>
              <th className="py-3 px-4 text-left">Total Amount</th>
              <th className="py-3 px-4 text-left">Paid</th>
              <th className="py-3 px-4 text-left">Due Date</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee, i) => (
              <motion.tr
                key={i}
                whileHover={{
                  scale: 1.01,
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
                className="border-b border-white/10"
              >
                <td className="py-3 px-4">{fee.month}</td>
                <td className="py-3 px-4">PKR {fee.amount}</td>
                <td className="py-3 px-4">PKR {fee.paid}</td>
                <td className="py-3 px-4">{fee.dueDate}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      fee.status === "Paid"
                        ? "bg-green-600/30 text-green-400"
                        : fee.status === "Pending"
                        ? "bg-yellow-600/30 text-yellow-400"
                        : "bg-red-600/30 text-red-400"
                    }`}
                  >
                    {fee.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="relative z-10 mt-10 text-gray-400 text-xs">
        © 2025 School LMS — Fee Management Module
      </p>
    </div>
  );
}
