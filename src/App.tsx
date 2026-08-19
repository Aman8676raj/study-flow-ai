import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import AITools from "./components/AITools";
import HowItWorks from "./components/HowItWorks";
import ProgressShowcase from "./components/ProgressShowcase";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-indigo-200 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <AITools />
          <HowItWorks />
          <ProgressShowcase />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
