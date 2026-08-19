import { motion } from "framer-motion";
import { Brain, CalendarClock, NotebookPen, BookOpenCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const FEATURES = [
  {
    icon: Brain,
    title: "AI Tutor",
    description: "Understand difficult concepts with explanations adapted to your learning level.",
  },
  {
    icon: NotebookPen,
    title: "Smart Notes",
    description: "Turn long study material into clear, structured notes.",
  },
  {
    icon: BookOpenCheck,
    title: "Quiz Generator",
    description: "Generate practice questions and test your understanding instantly.",
  },
  {
    icon: CalendarClock,
    title: "Study Planner",
    description: "Create focused study sessions and stay consistent before exams.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything you need to study with confidence.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">
            One focused workspace that replaces scattered notes, tabs, and last-minute cramming.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:shadow-black/30"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-300 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
                  <feature.icon size={20} />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
