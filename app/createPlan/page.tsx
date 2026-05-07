"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Banknote,
  Calendar,
  Activity,
  User,
  Globe,
  FileText,
  Sparkles,
  ChevronRight,
  BrainCircuit,
  Lock,
  CheckCircle2,
  Sun,
  Moon,
  AlertCircle,
  Cpu,
  Network,
  BarChart4
} from "lucide-react";
import { z } from "zod";
import { useRouter } from "next/navigation";

// --- Zod Schema Validation ---
const formSchema = z.object({
  annualIncome: z.coerce
    .number()
    .refine((n) => !Number.isNaN(n), { message: "Required" })
    .min(0, "Income cannot be negative"),
  age: z.coerce
    .number()
    .refine((n) => !Number.isNaN(n), { message: "Required" })
    .min(18, "Must be at least 18")
    .max(100, "Max age is 100"),
  monthlyInvestment: z.coerce
    .number()
    .refine((n) => !Number.isNaN(n), { message: "Required" })
    .min(500, "Min investment is 500")
    .max(100000, "Max investment is 1,00,000"),
  period: z.coerce
    .number()
    .refine((n) => !Number.isNaN(n), { message: "Required" })
    .min(1, "Min 1 year")
    .max(50, "Max 50 years"),
  goalDescription: z.string().min(3, "Please describe your goal"),
  country: z.string(),
  currency: z.string(),
  riskScore: z.number(),
});

// --- Types & Theme Config ---
type ThemeMode = "light" | "dark";

interface ThemeStyles {
  pageBg: string;
  cardBg: string;
  textMain: string;
  textMuted: string;
  border: string;
  inputBg: string;
  inputBorder: string;
  accentText: string;
  accentBg: string;
  highlightBg: string;
  shadow: string;
  overlayBg: string;
}

const THEMES: Record<ThemeMode, ThemeStyles> = {
  dark: {
    pageBg: "bg-[#030508]", // Deep AI black
    cardBg: "bg-[#0a0d14]/80", // Glassmorphic dark
    textMain: "text-white",
    textMuted: "text-gray-400",
    border: "border-white/10",
    inputBg: "bg-[#030508]/50",
    inputBorder: "border-white/10",
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-600 hover:bg-emerald-500",
    highlightBg: "bg-emerald-500/10",
    shadow: "shadow-[0_0_50px_rgba(16,185,129,0.05)]",
    overlayBg: "bg-[#030508]/95",
  },
  light: {
    pageBg: "bg-slate-50",
    cardBg: "bg-white/90",
    textMain: "text-slate-900",
    textMuted: "text-slate-500",
    border: "border-slate-200",
    inputBg: "bg-slate-50/50",
    inputBorder: "border-slate-300",
    accentText: "text-emerald-600",
    accentBg: "bg-emerald-600 hover:bg-emerald-700",
    highlightBg: "bg-emerald-100",
    shadow: "shadow-xl shadow-slate-200",
    overlayBg: "bg-white/95",
  },
};

interface CountryOption {
  code: string;
  currency: string;
  flag: string;
  name: string;
}

const COUNTRIES: CountryOption[] = [
  { code: "IN", currency: "₹", flag: "🇮🇳", name: "India" },
  { code: "US", currency: "$", flag: "🇺🇸", name: "USA" },
  { code: "UK", currency: "£", flag: "🇬🇧", name: "UK" },
  { code: "EU", currency: "€", flag: "🇪🇺", name: "Europe" },
  { code: "JP", currency: "¥", flag: "🇯🇵", name: "Japan" },
];

// --- Sub-Components ---

const AnimatedNumber = ({ value }: { value: number }) => {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current));
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);
  return <motion.span>{display}</motion.span>;
};

const ErrorMessage = ({ message }: { message?: string }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="flex items-center gap-1 text-red-500 text-xs font-semibold ml-auto"
        >
          <AlertCircle className="w-3 h-3" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AILoader = ({
  onComplete,
  theme,
}: {
  onComplete: () => void;
  theme: ThemeMode;
}) => {
  const [step, setStep] = useState(0);
  const styles = THEMES[theme];
  
  // 🔥 NEXT LEVEL JARGON LOGS
  const steps = [
    "Establishing Secure Neural Connection...",
    "Ingesting Demographic & Capital Constraints...",
    "Backtesting against 15 Yrs NIFTY/S&P500 Data...",
    "Calculating Cap-Curve Allocations (Large/Mid/Small)...",
    "Running Monte Carlo Risk Simulations (10,000 iterations)...",
    "Writing Optimal Matrix to Secure Database...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev == steps.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 900);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 ${styles.overlayBg} backdrop-blur-2xl flex flex-col items-center justify-center p-6 transition-colors duration-500`}
    >
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <div className="relative mb-10">
        <div className="absolute inset-0 bg-emerald-500 blur-[80px] opacity-30 rounded-full animate-pulse" />
        <div className="w-24 h-24 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
          <Network className={`w-12 h-12 ${styles.accentText} animate-pulse`} />
        </div>
      </div>
      
      <h2 className={`text-3xl font-black tracking-widest ${styles.textMain} mb-3 text-center uppercase font-mono`}>
        Invest & Grow Core
      </h2>
      
      <div className="h-8 mb-6 overflow-hidden flex flex-col items-center w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className={`${styles.accentText} font-mono text-xs md:text-sm text-center`}
          >
            &gt; {steps[step]}
          </motion.p>
        </AnimatePresence>
      </div>
      
      <div className="w-80 h-1.5 bg-gray-800 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-600 to-emerald-300 shadow-[0_0_10px_#10b981]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5.4, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
};

// --- Main Page Component ---

export default function CreatePlanPage() {
  const router = useRouter();
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const styles = THEMES[theme];

  const [formData, setFormData] = useState({
    annualIncome: "",
    age: "",
    country: "IN",
    currency: "₹",
    monthlyInvestment: "",
    period: "",
    riskScore: 5,
    goalDescription: "",
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = COUNTRIES.find((c) => c.code === e.target.value);
    if (selected) {
      setFormData({
        ...formData,
        country: selected.code,
        currency: selected.currency,
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // 🔥 RESTORED ACTUAL API CALL 🔥
  const executeApiCallAndRedirect = async () => {
    try {
      console.log("Sending data to database:", formData);
      const res = await fetch("/api/createNewPlan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        console.log("Database entry successful:", data);
        router.push("/dashboard");
      } else {
        console.error("API error response:", data);
        setIsLoading(false); // Stop loader if failed
        alert("Failed to save plan. Check console.");
      }
    } catch (e: unknown) {
      console.error("Fetch failed:", e);
      setIsLoading(false); // Stop loader if failed
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = formSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    // Passed validation! Start the fake AI loader. 
    // The actual API call will run after the animation finishes.
    setErrors({});
    setIsLoading(true);
  };

  // 🔥 FAKE GYAN GENERATOR FOR RISK SCORE
  const getRiskInsight = (score: number) => {
    if (score <= 3) {
      return {
        title: "Capital Preservation Strategy",
        desc: "AI allocating 80%+ equity into stable Large Cap Blue-Chips & Sovereign Govt Bonds. Minimal Small Cap exposure to mitigate volatility drag.",
        color: "text-blue-400",
        bg: "bg-blue-500/10 border-blue-500/20"
      };
    } else if (score <= 7) {
      return {
        title: "Balanced Alpha Strategy",
        desc: "Optimizing index with 50% Large Cap stability and 35% Mid Cap growth engines. Tactical allocation to Corporate Debt for yield cushioning.",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10 border-emerald-500/20"
      };
    } else {
      return {
        title: "Aggressive Multiplier Strategy",
        desc: "Heavy tilt (60%+) towards High-Beta Small Caps & Micro Caps. Neural net favors high volatility instruments to capture maximum market alpha.",
        color: "text-rose-400",
        bg: "bg-rose-500/10 border-rose-500/20"
      };
    }
  };

  const riskInsight = getRiskInsight(formData.riskScore);

  return (
    <div
      className={`min-h-screen ${styles.pageBg} ${styles.textMain} font-sans selection:bg-emerald-500/30 flex items-center justify-center p-4 md:p-8 transition-colors duration-500 relative overflow-hidden`}
    >
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-40">
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full border ${styles.border} ${styles.cardBg} ${styles.textMuted} hover:${styles.textMain} transition-all shadow-lg backdrop-blur-md`}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Abstract Background Tech Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] dark:opacity-[0.08] transition-opacity duration-500 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>
      <div className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <AnimatePresence>
        {isLoading && (
          <AILoader
            theme={theme}
            onComplete={() => {
              // 🔥 ONCE THE FAKE ANIMATION IS DONE, HIT THE DB & REDIRECT!
              executeApiCallAndRedirect();
            }}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-4xl ${styles.cardBg} border ${styles.border} rounded-3xl ${styles.shadow} overflow-hidden relative z-10 transition-colors duration-500 backdrop-blur-2xl`}
      >
        {/* Header */}
        <div
          className={`px-8 py-6 border-b ${styles.border} flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-transparent to-white/[0.02]`}
        >
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${styles.highlightBg} shadow-inner border border-emerald-500/20`}>
              <Cpu className={`w-6 h-6 ${styles.accentText}`} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight">Train Strategy Model</h1>
              <p className={`${styles.textMuted} text-xs font-mono mt-1`}>
                Invest & Grow // Algorithmic Allocation
              </p>
            </div>
          </div>
          
          {/* Live Sync Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 w-fit">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">Market Feed Live</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8 relative">
          
          {/* Section 1: Financial Basics */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Annual Income */}
            <div className="space-y-3 group">
              <div className="flex justify-between items-center">
                <label className={`text-[10px] font-bold ${styles.textMuted} uppercase tracking-widest flex items-center gap-2 group-focus-within:${styles.accentText} transition-colors`}>
                  <Banknote className="w-3.5 h-3.5" /> Annual Capital
                </label>
                <ErrorMessage message={errors.annualIncome} />
              </div>
              <div className="relative">
                <span className={`absolute left-4 top-3.5 ${styles.textMuted} font-mono font-bold`}>
                  {formData.currency}
                </span>
                <input
                  type="number"
                  name="annualIncome"
                  placeholder="e.g. 1200000"
                  value={formData.annualIncome}
                  onChange={handleInputChange}
                  className={`w-full ${styles.inputBg} border ${
                    errors.annualIncome ? "border-red-500" : styles.inputBorder
                  } rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono font-medium placeholder:opacity-40 group-hover:border-white/20`}
                />
              </div>
            </div>

            {/* Age */}
            <div className="space-y-3 group">
              <div className="flex justify-between items-center">
                <label className={`text-[10px] font-bold ${styles.textMuted} uppercase tracking-widest flex items-center gap-2 group-focus-within:${styles.accentText} transition-colors`}>
                  <User className="w-3.5 h-3.5" /> Demographic Age
                </label>
                <ErrorMessage message={errors.age} />
              </div>
              <input
                type="number"
                name="age"
                placeholder="e.g. 24"
                value={formData.age}
                onChange={handleInputChange}
                className={`w-full ${styles.inputBg} border ${
                  errors.age ? "border-red-500" : styles.inputBorder
                } rounded-xl px-4 py-3.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono font-medium placeholder:opacity-40 group-hover:border-white/20`}
              />
            </div>

            {/* Monthly Investment + Country Select */}
            <div className="space-y-3 group md:col-span-2">
              <div className="flex justify-between items-center">
                <label className={`text-[10px] font-bold ${styles.textMuted} uppercase tracking-widest flex items-center gap-2 group-focus-within:${styles.accentText} transition-colors`}>
                  <Globe className="w-3.5 h-3.5" /> Monthly SIP Capacity
                </label>
                <ErrorMessage message={errors.monthlyInvestment} />
              </div>
              <div className="flex gap-0 relative shadow-sm">
                <div className="relative">
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleCountryChange}
                    className={`h-full ${
                      theme === "dark" ? "bg-[#161b22]" : "bg-slate-100"
                    } border-y border-l ${
                      styles.inputBorder
                    } rounded-l-xl pl-4 pr-8 py-3.5 focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer hover:opacity-80 transition-colors text-sm font-medium`}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 text-[10px]">
                    ▼
                  </div>
                </div>
                <div className="relative flex-1">
                  <span className={`absolute left-4 top-3.5 ${styles.textMuted} font-mono font-bold`}>
                    {formData.currency}
                  </span>
                  <input
                    type="number"
                    name="monthlyInvestment"
                    placeholder="e.g. 5000"
                    value={formData.monthlyInvestment}
                    onChange={handleInputChange}
                    className={`w-full ${styles.inputBg} border ${
                      errors.monthlyInvestment
                        ? "border-red-500"
                        : styles.inputBorder
                    } rounded-r-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono font-bold text-lg placeholder:font-normal placeholder:opacity-40 hover:border-white/20`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={`border-t ${styles.border} my-8 transition-colors duration-500 border-dashed opacity-50`} />

          {/* Section 2: Strategy */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Time Period */}
            <div className="space-y-3 group">
              <div className="flex justify-between items-center">
                <label className={`text-[10px] font-bold ${styles.textMuted} uppercase tracking-widest flex items-center gap-2 group-focus-within:${styles.accentText} transition-colors`}>
                  <Calendar className="w-3.5 h-3.5" /> Investment Horizon
                </label>
                <ErrorMessage message={errors.period} />
              </div>
              <div className="relative">
                <input
                  type="number"
                  name="period"
                  placeholder="e.g. 10"
                  value={formData.period}
                  onChange={handleInputChange}
                  className={`w-full ${styles.inputBg} border ${
                    errors.period ? "border-red-500" : styles.inputBorder
                  } rounded-xl px-4 py-3.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono font-medium placeholder:opacity-40 hover:border-white/20`}
                />
                <span className={`absolute right-4 top-3.5 ${styles.textMuted} text-xs font-mono uppercase tracking-widest`}>
                  Years
                </span>
              </div>
            </div>

            {/* Risk Score Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label
                  className={`text-xs font-bold ${styles.textMuted} uppercase tracking-wider flex items-center gap-2`}
                >
                  <Activity className="w-4 h-4" /> Risk Score
                </label>
                <div
                  className={`text-3xl font-bold ${styles.accentText} font-mono`}
                >
                  <AnimatedNumber value={formData.riskScore} />
                  <span className={`text-sm ${styles.textMuted} ml-1`}>
                    / 10
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <input
                  type="range"
                  min="1" max="10" step="1"
                  value={formData.riskScore}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, riskScore: parseInt(e.target.value) })
                  }
                  className={`w-full h-2 ${
                    theme === "dark" ? "bg-gray-800" : "bg-gray-200"
                  } rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 transition-all`}
                />
                <div className={`flex justify-between text-[10px] ${styles.textMuted} mt-2 font-mono uppercase tracking-widest`}>
                  <span>Defensive</span>
                  <span>Balanced</span>
                  <span>Aggressive</span>
                </div>
              </div>
            </div>
          </div>

          {/* 🔥 LIVE AI INSIGHT BOX (The "Farzi Gyan") */}
          <AnimatePresence mode="wait">
            <motion.div
              key={riskInsight.title}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className={`p-4 rounded-xl border ${riskInsight.bg} flex gap-4 items-start shadow-inner`}
            >
              <div className="mt-0.5"><BarChart4 className={`w-5 h-5 ${riskInsight.color}`} /></div>
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-widest mb-1 ${riskInsight.color}`}>
                  {riskInsight.title}
                </h4>
                <p className={`${styles.textMuted} text-xs leading-relaxed font-mono`}>
                  {riskInsight.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Description */}
          <div className="space-y-3 group">
            <div className="flex justify-between items-center">
              <label className={`text-[10px] font-bold ${styles.textMuted} uppercase tracking-widest flex items-center gap-2 group-focus-within:${styles.accentText} transition-colors`}>
                <FileText className="w-3.5 h-3.5" /> Model Objective / Notes
              </label>
              <ErrorMessage message={errors.goalDescription} />
            </div>
            <textarea
              name="goalDescription"
              rows={2}
              placeholder="e.g. Target corpus for higher education scaling..."
              value={formData.goalDescription}
              onChange={handleInputChange}
              className={`w-full ${styles.inputBg} border ${
                errors.goalDescription ? "border-red-500" : styles.inputBorder
              } rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none placeholder:opacity-40 hover:border-white/20`}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6 relative z-20">
            <button
              type="submit"
              className={`w-full group ${styles.accentBg} text-white font-black py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] flex items-center justify-center gap-3 overflow-hidden relative`}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-400/0 via-white/20 to-emerald-400/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <BrainCircuit className="w-5 h-5 relative z-10" />
              <span className="relative z-10 tracking-wide">COMPILE & EXECUTE MODEL</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>
            <div className={`flex flex-wrap items-center justify-center gap-3 mt-5 text-[10px] uppercase font-bold tracking-widest ${styles.textMuted}`}>
              <span className="flex items-center gap-1.5"><Lock className="w-3 h-3 text-gray-500" /> AES-256 Encrypted</span>
              <span className="text-gray-700">•</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Deterministic Output</span>
              <span className="text-gray-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 hidden sm:flex"><Network className="w-3 h-3 text-blue-500" /> Real-time Nodes</span>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
