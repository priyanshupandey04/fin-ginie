"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings2,
  IndianRupee,
  Activity,
  FileText,
  Calendar,
  X,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { MessageObject } from "@/app/dashboard/[planId]/showPlan";

type Props = {
  planId: number;
  handleResponse: (data: MessageObject) => void;
};

type FormData = {
  monthlyInvestment: number | string;
  riskScore: number | string;
  goalDescription: string;
  startDate: string | null;
};

const UpdatePlan = ({ planId, handleResponse }: Props) => {
  const [wantToUpdate, setWantToUpdate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isManualDate, setIsManualDate] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    monthlyInvestment: "",
    riskScore: "",
    goalDescription: "",
    startDate: "",
  });

  const update = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      monthlyInvestment: Number(formData.monthlyInvestment),
      riskScore: Number(formData.riskScore),
      goalDescription: formData.goalDescription,
      planId: planId,
      // Send null if manual date is not selected
      startDate: isManualDate && formData.startDate ? formData.startDate : null,
    };

    console.log("Sending payload to backend: ", payload);

    try {
      console.log("payload = ", payload);
      const response = await fetch(`/api/updatePlan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      console.log("data = ", data);

      if (data.success) {
        console.log("Update successful: ", data);
        // Reset and close on success
        setWantToUpdate(false);
        setIsManualDate(false);
        setFormData({
          monthlyInvestment: "",
          riskScore: "",
          goalDescription: "",
          startDate: "",
        });

        // Optional: Trigger a refresh of the parent component here if needed
        // window.location.reload();
        handleResponse({
          message: data.message,
          status: 200,
        });
      } else {
        setErr(data.message);
        handleResponse({ message: data.message, status: data.status });
      }
    } catch (e) {
      console.error("Update failed: ", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
     
      <AnimatePresence mode="wait">
        {!wantToUpdate ? (
          // --- DEFAULT STATE (BUTTON) ---
          <motion.button
            key="update-btn"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={() => setWantToUpdate(true)}
            className="w-full group relative inline-flex items-center justify-between px-6 py-4 text-sm font-bold text-white bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 hover:border-emerald-500/50 transition-all duration-300 shadow-lg overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="flex items-center gap-3 relative z-10">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                <Settings2 className="w-5 h-5" />
              </div>
              Adjust Plan Trajectory
            </span>
            <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all relative z-10" />
          </motion.button>
        ) : (
          // --- FORM STATE ---
          <motion.form
            key="update-form"
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={update}
            className="w-full bg-[#0c0e12] border border-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Settings2 className="text-emerald-400 w-5 h-5" />
                Configure Strategy
              </h4>
              <button
                type="button"
                onClick={() => setWantToUpdate(false)}
                className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-full transition-colors border border-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5 relative z-10">
              {/* Monthly Investment */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">
                  Monthly SIP Amount
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <IndianRupee className="w-4 h-4 text-zinc-400" />
                  </div>
                  <input
                    required
                    type="number"
                    placeholder="e.g. 5000"
                    value={formData.monthlyInvestment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        monthlyInvestment: e.target.value,
                      })
                    }
                    className="w-full bg-[#06080a] border border-zinc-800 text-white text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 block pl-10 p-3.5 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Risk Score */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1 flex justify-between">
                  <span>Risk Appetite (1-10)</span>
                  <span className="text-emerald-400 font-mono">
                    {formData.riskScore || 0}/10
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Activity className="w-4 h-4 text-zinc-400" />
                  </div>
                  <input
                    required
                    type="number"
                    min="1"
                    max="10"
                    placeholder="e.g. 5"
                    value={formData.riskScore}
                    onChange={(e) =>
                      setFormData({ ...formData, riskScore: e.target.value })
                    }
                    className="w-full bg-[#06080a] border border-zinc-800 text-white text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 block pl-10 p-3.5 transition-all outline-none"
                  />
                </div>
                {/* Visual indicator for risk */}
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.riskScore || 1}
                  onChange={(e) =>
                    setFormData({ ...formData, riskScore: e.target.value })
                  }
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Goal Description */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">
                  Goal Notes (Optional)
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-0 pl-4 pointer-events-none">
                    <FileText className="w-4 h-4 text-zinc-400" />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="e.g. Adjusted to save for a new car..."
                    value={formData.goalDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        goalDescription: e.target.value,
                      })
                    }
                    className="w-full bg-[#06080a] border border-zinc-800 text-white text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 block pl-10 p-3.5 transition-all outline-none resize-none"
                  />
                </div>
              </div>

              {/* Custom Date Toggle */}
              <div className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl mt-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white">
                      Custom Timeline
                    </h5>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-0.5">
                      Manually set dates
                    </p>
                  </div>
                </div>

                {/* Sleek Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setIsManualDate(!isManualDate)}
                  className={`relative w-12 h-6 flex items-center rounded-full transition-colors duration-300 focus:outline-none ${isManualDate ? "bg-emerald-500" : "bg-zinc-700"}`}
                >
                  <motion.div
                    layout
                    className="w-4 h-4 bg-white rounded-full shadow-md"
                    initial={false}
                    animate={{ x: isManualDate ? 26 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>

              {/* Conditional Date Inputs */}
              <AnimatePresence>
                {isManualDate && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className=" overflow-hidden items-center "
                  >
                    <div className="space-y-2 mt-2 ">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-2">
                        Start Date
                      </label>
                      <input
                        required={isManualDate}
                        type="date"
                        value={formData.startDate!}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            startDate: e.target.value,
                          })
                        }
                        className="w-full bg-[#06080a] border border-zinc-800 text-white text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 block p-3 transition-all outline-none [color-scheme:dark]"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="mt-8 flex gap-3 relative z-10">
              <button
                type="button"
                onClick={() => setWantToUpdate(false)}
                className="flex-1 py-3.5 px-4 text-sm font-bold text-zinc-400 bg-transparent border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-[2] py-3.5 px-4 text-sm font-bold text-black bg-emerald-500 rounded-xl hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating Strategy...
                  </>
                ) : (
                  "Save New Trajectory"
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UpdatePlan;
