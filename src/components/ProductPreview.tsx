import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Brain,
  CalendarClock,
  LayoutGrid,
  MessageCircle,
  NotebookPen,
  SendHorizontal,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutGrid, active: true },
  { label: "AI Tutor", icon: Brain, active: false },
  { label: "Notes", icon: NotebookPen, active: false },
  { label: "Quiz Generator", icon: BookOpen, active: false },
  { label: "Study Planner", icon: CalendarClock, active: false },
  { label: "Progress", icon: BarChart3, active: false },
];

const UPCOMING = [
  { name: "Database Management Systems", time: "Tomorrow, 6:00 PM", color: "bg-amber-400" },
  { name: "Computer Networks", time: "Wed, 4:30 PM", color: "bg-sky-400" },
  { name: "Operating Systems", time: "Fri, 5:00 PM", color: "bg-indigo-400" },
];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export default function ProductPreview() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.08, delayChildren: 0.1 }}
      className="relative mx-auto w-full max-w-5xl"
    >
      {/* Soft glow behind the dashboard */}
      <div className="pointer-events-none absolute -inset-6 -z-10 hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-200/40 via-violet-100/30 to-transparent blur-2xl sm:block dark:from-indigo-500/10 dark:via-violet-500/5" />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_70px_-15px_rgba(30,41,59,0.25)] sm:rounded-3xl dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_20px_70px_-15px_rgba(0,0,0,0.6)]">
        {/* Browser chrome bar */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 hidden rounded-md bg-white px-3 py-1 text-[11px] font-medium text-slate-400 shadow-sm sm:inline-block dark:bg-slate-800 dark:text-slate-500">
            studyflow.ai/dashboard
          </span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-52 shrink-0 flex-col gap-1 border-r border-slate-100 bg-slate-50/60 p-4 md:flex dark:border-white/10 dark:bg-white/[0.02]">
            <div className="mb-3 flex items-center gap-2 px-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-[10px] font-bold text-white">
                S
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Workspace</span>
            </div>
            {SIDEBAR_ITEMS.map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
                }`}
              >
                <Icon size={15} />
                {label}
              </div>
            ))}
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1 p-4 sm:p-6">
            <motion.div variants={item} className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  Good morning, Aman 👋
                </h3>
                <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">Here's your study snapshot for today.</p>
              </div>
              <span className="hidden rounded-full border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-500 sm:inline-block dark:border-white/10 dark:text-slate-400">
                Tuesday, 10 Feb
              </span>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
              {/* Progress card */}
              <motion.div
                variants={item}
                className="rounded-xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-4 dark:border-white/10 dark:from-white/[0.03] dark:to-white/[0.01]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  Today's Progress
                </p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">78%</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "78%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">2h 15m studied today</p>
              </motion.div>

              {/* Continue learning */}
              <motion.div
                variants={item}
                className="rounded-xl border border-slate-100 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  Continue Learning
                </p>
                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">Operating Systems</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Process Scheduling</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                  <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">72% complete</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-slate-900 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                  Continue Learning →
                </button>
              </motion.div>

              {/* Upcoming study */}
              <motion.div
                variants={item}
                className="rounded-xl border border-slate-100 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  Upcoming Study
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {UPCOMING.map((u) => (
                    <div key={u.name} className="flex items-center gap-2.5">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${u.color}`} />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-700 dark:text-slate-200">{u.name}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">{u.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* AI Tutor conversation */}
              <motion.div
                variants={item}
                className="rounded-xl border border-slate-100 bg-white p-4 lg:col-span-2 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                    <MessageCircle size={13} />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    AI Tutor
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-slate-900 px-3.5 py-2 text-xs text-white sm:text-[13px] dark:bg-indigo-600">
                    Explain virtual memory in simple terms.
                  </div>
                  <div className="mr-auto max-w-[90%] rounded-2xl rounded-tl-sm bg-slate-100 px-3.5 py-2 text-xs text-slate-700 sm:text-[13px] dark:bg-white/5 dark:text-slate-200">
                    Think of virtual memory as an extension of your computer's RAM — it lets your system use disk
                    space as if it were extra memory, so larger programs can run smoothly.
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="flex-1 truncate text-xs text-slate-400 dark:text-slate-500">
                    Ask anything about your studies...
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                    <SendHorizontal size={12} />
                  </span>
                </div>
              </motion.div>

              {/* Streak / quick stat */}
              <motion.div
                variants={item}
                className="flex flex-col justify-between rounded-xl border border-slate-100 bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-100">Study Streak</p>
                <div className="mt-2">
                  <span className="font-display text-3xl font-extrabold">12</span>
                  <span className="ml-1 text-sm font-medium text-indigo-100">days</span>
                </div>
                <p className="mt-2 text-xs text-indigo-100/90">Keep it going — you're building a strong habit.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
