import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarRange, FileText, Lightbulb, ListChecks } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const TOOLS = [
  {
    icon: Lightbulb,
    title: "Explain a Topic",
    description: "Turn complex concepts into simple explanations.",
    demoLabel: "Topic",
    demoInput: "Explain TCP vs UDP",
    demoOutput:
      "TCP is reliable and connection-based — great for accuracy. UDP is faster but doesn't guarantee delivery — great for speed. Think reliability vs. speed.",
  },
  {
    icon: FileText,
    title: "Summarize Notes",
    description: "Transform long material into concise study notes.",
    demoLabel: "Source",
    demoInput: "Chapter 4 — Cell Biology (12 pages)",
    demoOutput:
      "• Cells are the basic unit of life\n• Mitochondria produce ATP energy\n• Nucleus stores genetic information\n• Cell membrane controls what enters/exits",
  },
  {
    icon: ListChecks,
    title: "Generate Quiz",
    description: "Create personalized questions from your study material.",
    demoLabel: "Material",
    demoInput: "Operating Systems — Process Scheduling",
    demoOutput:
      "Q1. What is the goal of round robin scheduling?\nQ2. Define context switching.\nQ3. Compare FCFS and SJF algorithms.",
  },
  {
    icon: CalendarRange,
    title: "Create Study Plan",
    description: "Build a realistic study schedule based on your goals.",
    demoLabel: "Goal",
    demoInput: "Exam in 10 days — 4 subjects",
    demoOutput:
      "Day 1-2: OS fundamentals\nDay 3-4: DBMS + practice quiz\nDay 5-6: Networks review\nDay 7-9: Mixed revision\nDay 10: Light recap",
  },
];

export default function AITools() {
  const [active, setActive] = useState(0);
  const tool = TOOLS[active];

  return (
    <section id="ai-tools" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            One AI. Your entire study workflow.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">
            Explore the core tools that power StudyFlow AI — select one to see it in action.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-14 sm:mt-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
              {TOOLS.map((t, i) => (
                <button
                  key={t.title}
                  onClick={() => setActive(i)}
                  className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    active === i
                      ? "border-indigo-300 bg-indigo-50/70 shadow-sm dark:border-indigo-400/40 dark:bg-indigo-500/10"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.02] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active === i
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 dark:bg-white/5 dark:text-slate-400"
                    }`}
                  >
                    <t.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{t.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                      <tool.icon size={16} />
                    </span>
                    <p className="font-display text-base font-bold text-slate-900 dark:text-white">{tool.title}</p>
                  </div>

                  <div className="mb-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                      {tool.demoLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{tool.demoInput}</p>
                  </div>

                  <div className="flex-1 rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-white p-3.5 dark:border-indigo-500/20 dark:from-indigo-500/5 dark:to-transparent">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-500 dark:text-indigo-300">
                      AI Result
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {tool.demoOutput}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
