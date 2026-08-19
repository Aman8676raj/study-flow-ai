import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import ProductPreview from "./ProductPreview";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />
        <div className="absolute right-[-10%] top-[20%] h-[300px] w-[300px] rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />
        <div
          className="absolute inset-0 opacity-[0.4] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(100,116,139,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.08) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-6"
      >
        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300"
        >
          <Sparkles size={13} />
          AI-powered learning workspace
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white"
        >
          Study smarter.
          <br />
          Learn faster.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg dark:text-slate-400"
        >
          Your AI study assistant for understanding difficult topics, creating better notes, practicing with
          quizzes, and staying on track for your next exam.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-9 sm:w-auto sm:flex-row">
          <button className="group flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl sm:w-auto dark:bg-white dark:text-slate-900 dark:shadow-white/10 dark:hover:bg-slate-100">
            Start Studying Free
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
          <button
            onClick={() => scrollTo("#how-it-works")}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md sm:w-auto dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/30"
          >
            See How It Works
          </button>
        </motion.div>
      </motion.div>

      <div className="mt-14 px-4 sm:mt-16 sm:px-6">
        <ProductPreview />
      </div>
    </section>
  );
}
