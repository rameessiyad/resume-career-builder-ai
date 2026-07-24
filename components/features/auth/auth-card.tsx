import { ReactNode } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4">
      {/* Background glow — matches landing page */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

      <Card className="relative z-10 w-full max-w-sm border border-slate-700/50 bg-slate-900/60 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
        <CardHeader className="items-center text-center">
          <Link
            href="/"
            className="mb-4 text-lg font-semibold tracking-tight text-white"
          >
            Resume Builder <span className="text-blue-400">AI</span>
          </Link>
          <CardTitle className="text-xl text-white">{title}</CardTitle>
          <CardDescription className="text-slate-400">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
