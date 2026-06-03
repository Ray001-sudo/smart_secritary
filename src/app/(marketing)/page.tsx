// Marketing Home Page
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center max-w-4xl">
        <h1 className="text-6xl font-black tracking-tighter mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Handwriting to Professional Asset.
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed">
          The only "Smart" Document Secretary that understands any language, messy cursive, 
          and legal nuance. Scan paper notes—get boardroom-ready PDFs.
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="px-8 h-14 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all">
            Start Scanning Now — Free
          </Button>
        </Link>
      </section>

      {/* Micro-Pain Feature Grid for SEO */}
      <section className="grid md:grid-cols-3 gap-8 py-16 px-6 max-w-6xl">
        <div className="p-8 border rounded-3xl bg-white hover:border-blue-500 transition-colors">
          <h3 className="font-bold text-xl mb-3">Bilingual Legal Rewrite</h3>
          <p className="text-slate-500 text-sm">Turn handwritten agreements from any language into formal English contracts automatically.</p>
        </div>
        <div className="p-8 border rounded-3xl bg-white hover:border-blue-500 transition-colors">
          <h3 className="font-bold text-xl mb-3">Study Mode</h3>
          <p className="text-slate-500 text-sm">Transform lecture notes into Anki-style flashcards and quizzes in one click.</p>
        </div>
        <div className="p-8 border rounded-3xl bg-white hover:border-blue-500 transition-colors">
          <h3 className="font-bold text-xl mb-3">Privacy First Redaction</h3>
          <p className="text-slate-500 text-sm">AI-powered PII detection hides signatures and IDs before you share.</p>
        </div>
      </section>
    </div>
  );
}
