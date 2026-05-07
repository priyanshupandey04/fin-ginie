"use client";

import NoPlans from "@/components/NoPlans";
import React, { useEffect, useState } from "react";
import { calculatePlanTrajectory } from "@/lib/finance";
import { 
  TrendingUp, 
  Activity, 
  ArrowRight, 
  Plus, 
  Wallet,
  Shield,
  Cpu,
  Terminal,
  Network,
  Bot,
  BarChart4
} from "lucide-react";
import { PlanWithVersions } from "@/lib/types";
import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
  id: number;
};

// --- ANIMATION VARIANTS ---
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Dashboardd({ id }: Props) {
  const [plans, setPlans] = useState<PlanWithVersions[]>([]);
  const [isFetching, setIsFetching] = useState<boolean>(true);
  
  // 🔥 Invest & Grow Fake ML Logs for Loading Screen
  const [loadingText, setLoadingText] = useState("Establishing secure connection...");
  const fakeLogs = [
    "Booting Invest & Grow AI Core...",
    "Analyzing Capital Constraints...",
    "Evaluating Risk-Reward Matrices...",
    "Running Algorithmic Trajectory Models...",
    "Optimizing Portfolio for Max ROI...",
    "Invest & Grow Engine Ready."
  ];

  useEffect(() => {
    let logIndex = 0;
    const interval = setInterval(() => {
      setLoadingText(fakeLogs[logIndex]);
      logIndex++;
      if (logIndex >= fakeLogs.length) logIndex = fakeLogs.length - 1;
    }, 600);

    const fetchAllPlans = async () => {
      try {
        const response = await fetch(`/api/getAllPlans?id=${id}`);
        const data = await response.json();

        if (data.plans && data.plans.length > 0) {
          setPlans(data.plans);
        } else {
          setPlans([]);
        }
      } catch (error) {
        console.error("Error fetching plans:", error);
      } finally {
        setTimeout(() => {
          setIsFetching(false);
          clearInterval(interval);
        }, 3200); // Wait for logs to finish
      }
    };
    
    fetchAllPlans();
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // 🔥 FORMATTER UTILS
  const formatCurrency = (amount: number) => {
    if (!amount) return "₹0";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // 💻 TERMINAL STYLE LOADING STATE (Invest & Grow Branded)
  if (isFetching) {
    return (
      <div className="min-h-screen bg-[#020406] flex justify-center items-center relative overflow-hidden font-mono text-emerald-500">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,transparent_90%,rgba(16,185,129,0.1)_100%)] bg-[length:100%_4px] pointer-events-none animate-[scan_2s_linear_infinite]"></div>
        
        <div className="flex flex-col items-start gap-4 relative z-10 bg-black/60 p-10 rounded-2xl border border-emerald-500/20 w-full max-w-lg shadow-[0_0_50px_rgba(16,185,129,0.1)] backdrop-blur-md">
          <div className="flex items-center gap-4 border-b border-emerald-500/30 pb-5 w-full mb-2">
            <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
               <Bot className="w-8 h-8 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl tracking-widest font-black text-white">Invest & Grow</h2>
              <p className="text-[10px] uppercase text-emerald-400 tracking-widest">AI Analysis Engine</p>
            </div>
          </div>
          <div className="space-y-3 text-sm w-full mt-2">
            <div className="space-y-3 text-xs md:text-sm w-full mt-4 font-mono">
            {/* Log 1 */}
            <div className="flex justify-between items-center opacity-70">
              <span>&gt; Establishing secure connection...</span>
              <span className="text-emerald-400 font-bold">[200 OK]</span>
            </div>
            
            {/* Log 2 */}
            <div className="flex justify-between items-center opacity-70">
              <span>&gt; Retrieving encrypted portfolio data...</span>
              <span className="text-emerald-400 font-bold">[SUCCESS]</span>
            </div>

            {/* Dynamic AI Loading Text */}
            <div className="flex items-center gap-2 mt-6 text-emerald-300 font-bold text-sm md:text-base border-l-2 border-emerald-500 pl-3">
              <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block"></span>
              {loadingText}
            </div>
          </div>  
          </div>
          <div className="w-full h-1.5 bg-emerald-950 mt-6 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: "0%" }} 
               animate={{ width: "100%" }} 
               transition={{ duration: 3.2, ease: "linear" }}
               className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_15px_#10b981]"
             />
          </div>
        </div>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="min-h-screen bg-[#020406]">
        <NoPlans />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020406] text-white p-4 md:p-8 lg:p-12 font-sans relative overflow-x-hidden selection:bg-emerald-500/30">
      
      {/* 🔥 SICK CSS ANIMATIONS */}
      <style jsx>{`
        @keyframes scan-line {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .animate-scan-line { animation: scan-line 2.5s ease-in-out infinite; }
        
        @keyframes eq {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        .bar-1 { animation: eq 1s ease-in-out infinite 0.1s; }
        .bar-2 { animation: eq 1s ease-in-out infinite 0.3s; }
        .bar-3 { animation: eq 1s ease-in-out infinite 0.5s; }
        .bar-4 { animation: eq 1s ease-in-out infinite 0.2s; }
        
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(255,255,255,0.015) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>

      {/* Abstract Backgrounds */}
      <div className="absolute top-[-10%] left-[20%] w-[800px] h-[600px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10 [mask-image:linear-gradient(to_bottom,white,transparent_80%)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- PREMIUM HEADER --- */}
        <div className="mb-14 flex flex-col md:flex-row md:justify-between md:items-end border-b border-white/5 pb-8 gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-md">
                  Invest & Grow
                </h1>
                <p className="text-sm font-mono text-emerald-400/80 tracking-widest uppercase mt-1">
                  AI-Powered Capital Optimization
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white/[0.01] backdrop-blur-xl border border-white/5 px-6 py-3 rounded-2xl flex items-center gap-5 shadow-xl">
               <div className="flex flex-col">
                 <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Active Models</span>
                 <span className="text-2xl font-black font-mono text-white">{plans.length}</span>
               </div>
               <div className="w-px h-8 bg-white/10"></div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Global Status</span>
                 <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-1">
                   <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> OPTIMIZED
                 </span>
               </div>
            </div>
          </div>
        </div>

        {/* --- ML OPTIMIZED GRID LAYOUT --- */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {plans.map((plan) => {
            const activeVersion = plan.versions[plan.versions.length - 1];
            const stats = calculatePlanTrajectory(plan.versions);

            return (
              <motion.div key={plan.id} variants={fadeInUp}>
                <Link href={`/dashboard/${plan.id}`} className="block h-full group">
                  <div className="h-full bg-gradient-to-b from-[#0a0d14] to-[#040508] border border-white/5 rounded-3xl p-7 transition-all duration-500 hover:border-emerald-500/40 hover:shadow-[0_10px_50px_-10px_rgba(16,185,129,0.15)] relative overflow-hidden flex flex-col justify-between transform hover:-translate-y-1">
                    
                    {/* Laser Scan Effect on Hover */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-400 shadow-[0_0_20px_#34d399] opacity-0 group-hover:opacity-100 group-hover:animate-scan-line z-50 pointer-events-none"></div>

                    {/* Radial Glow on Hover */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-700 pointer-events-none opacity-0 group-hover:opacity-100"></div>

                    {/* Header */}
                    <div className="mb-8 relative z-10">
                      <div className="flex justify-between items-start mb-5">
                        <div className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-400 font-mono font-bold tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                          <Network className="w-3 h-3 animate-spin-slow" />
                          ALGO ACTIVE
                        </div>
                        <div className="p-2.5 rounded-full bg-white/5 border border-white/5 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-all duration-300">
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transform group-hover:translate-x-1" />
                        </div>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-2 line-clamp-1 group-hover:text-emerald-300 transition-colors">
                        {plan.label || "Capital Strategy"}
                      </h2>
                      <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
                        T-Horizon: {new Date(plan.startDate).getFullYear()} <ArrowRight className="w-3 h-3 opacity-50"/> {new Date(plan.endDate).getFullYear()}
                      </div>
                    </div>

                    {/* Projected Corpus (The Big Number) */}
                    <div className="bg-[#020305] rounded-2xl p-6 border border-white/5 mb-6 relative z-10 group-hover:border-emerald-500/20 transition-colors shadow-inner">
                      <div className="flex justify-between items-end mb-2">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
                          <BarChart4 className="w-3 h-3 text-emerald-500" /> AI Predicted Corpus
                        </div>
                        {/* Live AI Equalizer Animation */}
                        <div className="flex items-end gap-0.5 h-4 opacity-50 group-hover:opacity-100 transition-opacity">
                           <div className="w-1 bg-emerald-500 rounded-t-sm bar-1"></div>
                           <div className="w-1 bg-emerald-500 rounded-t-sm bar-2"></div>
                           <div className="w-1 bg-emerald-500 rounded-t-sm bar-3"></div>
                           <div className="w-1 bg-emerald-500 rounded-t-sm bar-4"></div>
                        </div>
                      </div>
                      
                      <div className="text-4xl font-black font-mono text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                        {formatCurrency(stats.totalValue)}
                      </div>
                      
                      {/* ROI Badge */}
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">
                        <TrendingUp className="w-3 h-3" /> +{formatCurrency(stats.gain)} ROI
                      </div>
                    </div>

                    {/* Footer Metrics (Capital & Risk) */}
                    <div className="grid grid-cols-2 gap-4 relative z-10">
                      <div className="flex flex-col bg-white/[0.01] p-3 rounded-xl border border-white/5">
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1">
                          <Wallet className="w-3 h-3"/> Monthly Capital
                        </span>
                        <span className="text-sm font-mono font-bold text-gray-200">
                          {formatCurrency(activeVersion.monthlyInvestment)}
                        </span>
                      </div>
                      <div className="flex flex-col bg-white/[0.01] p-3 rounded-xl border border-white/5">
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1">
                          <Shield className="w-3 h-3 text-blue-400"/> Risk Metric
                        </span>
                        <span className="text-sm font-mono font-bold text-blue-300 flex items-center gap-2">
                          {activeVersion.riskScore}/10
                          <span className={`w-1.5 h-1.5 rounded-full ${activeVersion.riskScore > 7 ? 'bg-red-500' : activeVersion.riskScore > 4 ? 'bg-yellow-500' : 'bg-emerald-500'}`}></span>
                        </span>
                      </div>
                    </div>

                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* --- CREATE NEW PLAN (AI Model Train CTA) --- */}
          <motion.div variants={fadeInUp}>
            <Link href="/createPlan" className="block h-full group">
              <div className="h-full bg-gradient-to-br from-blue-900/10 to-indigo-900/5 border border-blue-500/20 border-dashed rounded-3xl p-8 transition-all duration-500 hover:bg-blue-900/20 hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] flex flex-col items-center justify-center text-center min-h-[320px] relative overflow-hidden">
                
                {/* Background Rotating Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/20 rounded-full blur-[50px] group-hover:bg-blue-500/30 transition-all duration-700"></div>

                <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300 shadow-[0_0_25px_rgba(59,130,246,0.2)] relative z-10 backdrop-blur-sm">
                  <Cpu className="w-10 h-10 text-blue-400 group-hover:text-blue-300 transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Initialize Strategy</h3>
                <p className="text-sm text-blue-200/60 max-w-[220px] leading-relaxed font-mono relative z-10">
                  Input capital & risk constraints to train a new Invest & Grow model.
                </p>
                
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 relative z-10">
                  Deploy Now <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </div>
  );
}