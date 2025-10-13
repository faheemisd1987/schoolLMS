// src/components/common/Modal.jsx
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  width = "500px",
  showCloseButton = true,
}) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-[9999]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          onClick={(e) => e.stopPropagation()}
          className={`bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#1e3a8a] text-white p-6 rounded-2xl shadow-2xl w-[90%] sm:w-[${width}] max-h-[85vh] overflow-y-auto border border-white/10`}
        >
          <div className="flex justify-between items-center mb-5 border-b border-white/10 pb-3">
            <h2 className="text-xl font-semibold">{title}</h2>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-300 hover:text-white text-lg"
              >
                ✕
              </button>
            )}
          </div>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
