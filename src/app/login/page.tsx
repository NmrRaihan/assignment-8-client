"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import FormField from "@/components/auth/FormField";
import PasswordField from "@/components/auth/PasswordField";
import SocialLogin from "@/components/auth/SocialLogin";
import { signIn } from "@/lib/auth-client";
import { getRedirectTarget } from "@/lib/redirect";
import { validateEmail } from "@/lib/validation";

type Errors = Partial<Record<"email" | "password", string>>;

export default function LoginPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  // Private pages send visitors here as /login?redirect=/create-event
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("redirect")) {
      toast("Please log in to continue.", { id: "login-required", icon: "🔒" });
    }
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const found: Errors = {};
    const emailError = validateEmail(email);
    if (emailError) found.email = emailError;
    if (!password) found.password = "Please enter your password.";

    setErrors(found);
    const firstError = Object.values(found)[0];
    if (firstError) {
      toast.error(firstError);
      return;
    }

    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Could not log in. Please check your details.");
      return;
    }

    toast.success("Welcome back! You are logged in.");
    router.push(getRedirectTarget());
    router.refresh();
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to create events and see the ones you joined."
      footer={
        <>
          New to Shohay?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />
        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Your password"
          autoComplete="current-password"
          error={errors.password}
        />

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? <span className="loading loading-spinner loading-sm" /> : "Log in"}
        </button>
      </form>

      <div className="divider my-6 text-sm">or</div>
      <SocialLogin />
    </AuthShell>
  );
}