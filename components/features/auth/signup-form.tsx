"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signupAction, type SignupState } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: SignupState = {};

export function SignupForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      router.push("/login?created=1");
    }
  }, [state.success, router]);

  const inputClass =
    "mt-1.5 border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500 focus-visible:ring-blue-500";

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="name" className="text-slate-300">
          Full name
        </Label>
        <Input
          id="name"
          name="name"
          placeholder="Jordan Rivera"
          required
          className={inputClass}
        />
        {state.fieldErrors?.name && (
          <p className="mt-1 text-sm text-red-400">{state.fieldErrors.name}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email" className="text-slate-300">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          className={inputClass}
        />
        {state.fieldErrors?.email && (
          <p className="mt-1 text-sm text-red-400">{state.fieldErrors.email}</p>
        )}
      </div>

      <div>
        <Label htmlFor="password" className="text-slate-300">
          Password
        </Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="At least 8 characters"
          required
          className={inputClass}
        />
        {state.fieldErrors?.password && (
          <p className="mt-1 text-sm text-red-400">
            {state.fieldErrors.password}
          </p>
        )}
      </div>

      {state.error && <p className="text-sm text-red-400">{state.error}</p>}

      <Button
        type="submit"
        className="w-full bg-blue-600 text-white hover:bg-blue-700"
        disabled={isPending}
      >
        {isPending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-400 hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
