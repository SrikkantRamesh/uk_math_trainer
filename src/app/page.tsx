import ConfigForm from "@/components/features/ConfigForm";
import Dashboard from "@/components/features/Dashboard";
import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 space-y-12 max-w-5xl mx-auto">
      <header className="text-center space-y-4 pt-8 md:pt-16">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-2">
          <GraduationCap className="text-indigo-600" size={40} />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Adhrith's <span className="text-indigo-600">11+ prep</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Master 11+ Mathematics with our distraction-free practice environment.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2">
          <ConfigForm />
        </div>
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-50/50 backdrop-blur rounded-2xl p-6 border border-slate-200/50">
            <h3 className="font-bold text-slate-800 mb-4">Your Progress</h3>
            <Dashboard />
          </div>

          <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-2">Quick Tip</h3>
            <p className="text-indigo-700 text-sm">
              Practice little and often using the "Instant Feedback" mode to learn from your mistakes immediately!
            </p>
          </div>
        </div>
      </div>

      <footer className="text-center text-slate-400 text-sm pt-12 pb-8">
        © {new Date().getFullYear()} Exam Prep. Good luck!
      </footer>
    </main>
  );
}
