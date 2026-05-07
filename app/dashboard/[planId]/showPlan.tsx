"use client";

import UpdatePlan from "@/components/UpdatePlan";
import { calculatePlanTrajectory } from "@/lib/finance";
import { PlanWithVersions } from "@/lib/types";
import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  Wallet,
  Activity,
  PieChart,
  Calendar,
  ShieldAlert,
  IndianRupee,
  FileText,
  User,
  ArrowRight,
} from "lucide-react";
import Message from "@/components/Message";

type Props = {
  planId: number;
};

type TotalCorpus = {
  breakdown: { equity: number; debt: number; gold: number };
  totalValue: number;
  totalInvested: number;
  gain: number;
};

export type MessageObject = {
  message: string;
  status: number;
} | null;

const ShowPlan = ({ planId }: Props) => {
  const [plan, setPlan] = useState<PlanWithVersions | null>(null);
  const [corpus, setCorpus] = useState<TotalCorpus | null>(null);
  const [loading, setLoading] = useState(true);
  const [messObj, setMessObj] = useState<MessageObject>(null);

  const handleResponse = (data: MessageObject) => {
    console.log("data of response= ", data);
    setMessObj(data);
  };

  const resetMessage = () => {
    console.log("resetMessage");
    setMessObj(null);
  };

  // 🔥 FETCH PLAN
  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch(`/api/getPlan?planId=${planId}`);
        const data = await res.json();

        if (data.plan && data.status === 200) {
          setPlan(data.plan);

          // 👉 calculate immediately
          const calculated = calculatePlanTrajectory(data.plan.versions);
          setCorpus(calculated);
        }
      } catch (error) {
        console.error("Error fetching plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [planId]);

  // ✅ DEBUG
  useEffect(() => {
    if (corpus) {
      console.log("CORPUS UPDATED = ", corpus);
    }
  }, [corpus]);

  // 🔥 FORMATTER UTILS
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // 🔥 LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex justify-center items-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-zinc-400 font-mono tracking-widest uppercase text-sm animate-pulse">
            Analyzing Trajectory...
          </p>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-[#09090b] flex justify-center items-center text-zinc-400">
        <div className="text-center">
          <ShieldAlert className="w-12 h-12 mx-auto text-red-500 mb-4 opacity-50" />
          <h2 className="text-2xl font-bold text-white mb-2">Plan Not Found</h2>
          <p>We couldn't locate the data for Plan ID: {planId}</p>
        </div>
      </div>
    );
  }

  // Get current active version for display stats
  const activeVersion = plan.versions[plan.versions.length - 1];

  return (
    <>
      {messObj && (
        <div className="w-full fixed z-2 ">
          <Message message={messObj.message} status={messObj.status} resetMessage={resetMessage} />
        </div>
      )}
      <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 lg:p-12 selection:bg-emerald-500/30 font-sans static">
        <div className="max-w-7xl mx-auto">
          {/* --- HEADER --- */}
          <div className="mb-10 flex flex-col md:flex-row md:justify-between md:items-end border-b border-zinc-800 pb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono font-medium mb-4">
                <Activity className="w-3 h-3" />
                <span>Plan ID: {planId}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
                {plan.label || "Untitled Investment Plan"}
              </h1>
              <p className="text-zinc-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Created on{" "}
                {new Date(plan.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <div className="text-left md:text-right bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">
                Current Risk Profile
              </p>
              <div className="flex items-center gap-3">
                <div className="h-2 w-24 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-100 to-orange-500 "
                    style={{
                      width: `${(activeVersion.riskScore / 10) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="text-xl font-mono text-white font-bold">
                  {activeVersion.riskScore}/10
                </span>
              </div>
            </div>
          </div>

          {/* --- CORPUS SUMMARY (BIG NUMBERS) --- */}
          {corpus && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {/* Projected Wealth */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-6 rounded-3xl shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-colors duration-500">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110">
                  <TrendingUp className="w-32 h-32 text-emerald-500" />
                </div>
                <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-4">
                  <TrendingUp size={16} className="text-emerald-500" />{" "}
                  Projected Corpus
                </h3>
                <div className="text-4xl lg:text-5xl font-bold text-white font-mono mb-2">
                  {formatCurrency(corpus.totalValue)}
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-sm font-mono border border-emerald-500/20">
                  + {formatCurrency(corpus.gain)} Net Gain
                </div>
              </div>

              {/* Total Invested */}
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl hover:border-zinc-700 transition-colors duration-300">
                <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-4">
                  <Wallet size={16} className="text-blue-400" /> Principal
                  Invested
                </h3>
                <div className="text-4xl font-bold text-zinc-200 font-mono mb-2">
                  {formatCurrency(corpus.totalInvested)}
                </div>
                <p className="text-zinc-500 text-sm">
                  Total capital deployed over time
                </p>
              </div>

              {/* Asset Breakdown */}
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl flex flex-col justify-center">
                <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <PieChart size={16} className="text-purple-400" /> Final Asset
                  Split
                </h3>
                <div className="space-y-3 w-full">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-zinc-300">Equity</span>
                    </div>
                    <span className="font-mono font-medium">
                      {formatCurrency(corpus.breakdown.equity)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      <span className="text-zinc-300">Debt</span>
                    </div>
                    <span className="font-mono font-medium">
                      {formatCurrency(corpus.breakdown.debt)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                      <span className="text-zinc-300">Gold</span>
                    </div>
                    <span className="font-mono font-medium">
                      {formatCurrency(corpus.breakdown.gold)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* --- LEFT COLUMN: VERSIONS TIMELINE --- */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Calendar className="text-emerald-500 w-6 h-6" /> Plan History &
                Versions
              </h3>

              <div className="relative border-l border-zinc-800 ml-4 space-y-8 pb-4">
                {[...plan.versions]
                  .sort(
                    (a, b) =>
                      new Date(a.endDate).getTime() -
                      new Date(b.endDate).getTime(),
                  )
                  .map((version, idx) => {
                    const isLatest = idx === plan.versions.length - 1;
                    return (
                      <div
                        key={version.id}
                        className="relative pl-8 md:pl-10 group"
                      >
                        {/* Timeline Node */}
                        <div
                          className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-4 border-[#09090b] transition-colors duration-300 ${isLatest ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" : "bg-zinc-600 group-hover:bg-zinc-400"}`}
                        ></div>

                        {/* Version Card */}
                        <div
                          className={`bg-zinc-900/50 border rounded-2xl p-5 md:p-6 transition-all duration-300 ${isLatest ? "border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)]" : "border-zinc-800 hover:border-zinc-700"}`}
                        >
                          {/* Card Header */}
                          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 border-b border-zinc-800/50 pb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <h4 className="font-bold text-lg text-white">
                                  Version {idx + 1}
                                </h4>
                                {isLatest && (
                                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/20">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-zinc-500 font-mono flex items-center gap-2">
                                {new Date(
                                  version.startDate,
                                ).toLocaleDateString()}{" "}
                                <ArrowRight className="w-3 h-3" />{" "}
                                {new Date(version.endDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-left md:text-right">
                              <div className="text-2xl font-bold font-mono text-emerald-400">
                                {formatCurrency(version.monthlyInvestment)}
                                <span className="text-sm text-zinc-500 font-sans font-normal">
                                  /mo
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Card Body (Grid Data) */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-[#09090b] rounded-xl p-3 border border-zinc-800/50">
                              <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
                                <Activity className="w-3 h-3" /> Risk Score
                              </div>
                              <div className="text-white font-mono">
                                {version.riskScore}/10
                              </div>
                            </div>
                            <div className="bg-[#09090b] rounded-xl p-3 border border-zinc-800/50">
                              <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
                                <User className="w-3 h-3" /> Age
                              </div>
                              <div className="text-white font-mono">
                                {version.age || "N/A"}
                              </div>
                            </div>
                            <div className="bg-[#09090b] rounded-xl p-3 border border-zinc-800/50">
                              <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
                                <IndianRupee className="w-3 h-3" /> Income
                              </div>
                              <div className="text-white font-mono">
                                {version.income
                                  ? formatCurrency(version.income)
                                  : "N/A"}
                              </div>
                            </div>
                            <div className="bg-[#09090b] rounded-xl p-3 border border-zinc-800/50 flex flex-col justify-center">
                              <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
                                <FileText className="w-3 h-3" /> Notes
                              </div>
                              <div
                                className="text-zinc-300 text-xs truncate"
                                title={version.notes || "No notes"}
                              >
                                {version.notes || "—"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* --- RIGHT COLUMN: UPDATE / EDIT PLAN --- */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div className="bg-gradient-to-b from-zinc-900 to-[#09090b] border border-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                  {/* Decorative background glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>

                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    Adjust Trajectory
                  </h3>
                  <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                    Salary increased? Risk appetite changed? Add a new version
                    to instantly recalculate your future wealth corpus.
                  </p>

                  {/* Wrap your existing UpdatePlan component */}
                  <div className="w-full">
                    <UpdatePlan
                      planId={planId}
                      handleResponse={handleResponse}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShowPlan;
