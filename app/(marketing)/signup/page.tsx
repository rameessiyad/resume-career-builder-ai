import { AuthCard } from "@/components/features/auth/auth-card";
import { SignupForm } from "@/components/features/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthCard title="Create your account" description="Free to start — no card required.">
      <SignupForm />
    </AuthCard>
  );
}