import { Suspense } from "react";
import { AuthCard } from "@/components/features/auth/auth-card";
import { LoginForm } from "@/components/features/auth/login-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Log in"
      description="Welcome back — let's get your resume moving."
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
