"use client";

import React, { useState, useEffect, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertOctagon, X } from "lucide-react";

type Props = {
  message: string;
  status: number;
  resetMessage: () => void;
};

const Message = ({ message, status, resetMessage }: Props) => {
  const [collapsed, setCollapsed] = useState(false);

  const isSuccess = status === 200;
  console.log("props = ", { message, status } + ", collapsed = ", collapsed);

  // Auto-collapse after 5 seconds for that premium automatic feel
  const reset = () => {
    setCollapsed(true);
    resetMessage();
  };

  setTimeout(() =>{
    reset();
  }, 5000);

  return (
    <AnimatePresence>
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0, y: -200, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95, filter: "blur(10px)" }}
          transition={{ duration: 0.4, type: "spring", bounce: 0.4 }}
          className="w-full max-w-md mx-auto my-4" // <-- Fixed "poori screen" issue here
        >
          <div
            className={`relative overflow-hidden rounded-2xl border p-4 shadow-2xl backdrop-blur-xl flex items-start gap-4 transition-colors duration-300
              ${
                isSuccess
                  ? "bg-emerald-950/40 border-emerald-500/30 shadow-emerald-900/20"
                  : "bg-red-950/40 border-red-500/30 shadow-red-900/20"
              }`}
          >
            {/* Background Glow */}
            <div
              className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px] pointer-events-none -z-10
                ${isSuccess ? "bg-emerald-500/20" : "bg-red-500/20"}`}
            ></div>

            {/* Premium Icon Container */}
            <div className="shrink-0 mt-0.5">
              {isSuccess ? (
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                  <AlertOctagon className="w-5 h-5 text-red-400" />
                </div>
              )}
            </div>

            {/* Message Content */}
            <div className="flex-1 min-w-0 py-1">
              <h4
                className={`text-xs font-black tracking-widest uppercase mb-1.5
                  ${isSuccess ? "text-emerald-400" : "text-red-400"}`}
              >
                {isSuccess ? "System Success" : "Action Failed"}
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed break-words font-medium">
                {message}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={reset}
              className={`shrink-0 p-1.5 rounded-lg transition-colors focus:outline-none
                ${
                  isSuccess
                    ? "hover:bg-emerald-500/20 text-emerald-500/60 hover:text-emerald-400"
                    : "hover:bg-red-500/20 text-red-500/60 hover:text-red-400"
                }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Animated Auto-Close Progress Bar (Ek number feature 🔥) */}
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              className={`absolute bottom-0 left-0 h-[3px] 
                ${isSuccess ? "bg-emerald-500" : "bg-red-500"}`}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Message;
