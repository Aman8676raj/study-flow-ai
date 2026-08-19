import { motion } from "framer-motion";
import { Flame, Target, TrendingUp } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const WEEK_DATA = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 3.2 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 4.0 },
  { day: "Fri", hours: 2.1 },
  { day: "Sat", hours: 3.6 },
  { day: "Sun", hours: 2.9 },
];

const MAX_HOURS = 4.5;

export default function ProgressShowcase() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            See your progress, not just your grades.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">
            A sample view of the progress dashboard inside StudyFlow AI.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-14 sm:mt-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Progress Overview</p>
              <span className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-400 dark:border-white/10 dark:text-slate-500">
                Illustrative product data
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
              {/* Weekly hours chart */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 lg:col-span-3 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    Weekly Study Hours
                  </p>
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <TrendingUp size={13} /> +18%
                  </span>
                </div>
                <div className="flex h-40 items-end justify-between gap-2 sm:gap-3">
                  {WEEK_DATA.map((d, i) => (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(d.hours / MAX_HOURS) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.06, ease: "easeOut" }}
                        className="w-full rounded-md bg-gradient-to-t from-indigo-600 to-violet-400"
                        style={{ maxWidth: 28 }}
                      />
                      <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <Target size={15} />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                      Quiz Accuracy
                    </p>
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white">86%</p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <TrendingUp size={15} />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                      Topics Completed
                    </p>
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white">34</p>
                </div>

                <div className="col-span-2 rounded-2xl border border-slate-100 bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white lg:col-span-1">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                      <Flame size={15} />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-100">
                      Current Streak
                    </p>
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold">12 days</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
