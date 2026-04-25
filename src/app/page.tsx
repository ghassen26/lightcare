import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Workflow from "@/components/Workflow";
import CitizenChatbot from "@/components/CitizenChatbot";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 selection:bg-blue-200">
      <Hero />
      <Problem />
      <Solution />
      <Workflow />
      <CitizenChatbot />
      <CTA />
      
      {/* Footer minimal */}
      <footer className="py-8 bg-slate-100 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p className="font-medium">&copy; {new Date().getFullYear()} LightCare. مبادرة المدينة الذكية.</p>
      </footer>
    </main>
  );
}
