import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        <span className="mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-400">
          🚀 AI-Powered Resume Builder
        </span>

        <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
          Build a{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text font-bold text-transparent">
            resume
          </span>{" "}
          that gets past the bots —
          <br />
          and lands with humans.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Create professional resumes with AI, optimize for ATS, generate cover
          letters, and track your job applications—all in one powerful platform.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-blue-600 px-8 text-white hover:bg-blue-700"
            >
              Get Started Free
            </Button>
          </Link>

          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 bg-transparent px-8 text-white hover:bg-slate-800"
            >
              Log In
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
