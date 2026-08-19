import { FileUp, LineChart, MessageSquareText } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const STEPS = [
  {
    number: "01",
    icon: FileUp,
    title: "Add Your Material",
    description: "Upload or paste your notes, topics, or study material.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Learn With AI",
    description: "Ask questions, generate explanations, summaries, and quizzes.",
  },
  {
    number: "03",
    icon: LineChart,
    title: "Track Your Progress",
    description: "Follow your study plan and see what you have mastered.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            From confusion to clarity in three steps.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">
            A simple loop that keeps you learning, practicing, and improving.
          </p>
        </ScrollReveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:mt-20 md:grid-cols-3 md:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block dark:via-white/15" />

          {STEPS.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12} className="relative flex flex-col items-start md:items-center md:text-center">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm sm:h-14 sm:w-14 dark:border-white/10 dark:bg-slate-900 dark:text-indigo-300">
                <step.icon size={20} />
              </div>
              <span className="mt-4 font-display text-xs font-bold tracking-widest text-indigo-400 dark:text-indigo-400/70">
                {step.number}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
