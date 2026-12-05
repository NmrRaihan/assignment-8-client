"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AuthShell from "@/components/auth/AuthShell";
import FormField from "@/components/auth/FormField";
import PasswordField from "@/components/auth/PasswordField";
import SocialLogin from "@/components/auth/SocialLogin";
import { signUp } from "@/lib/auth-client";
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePhotoUrl,
} from "@/lib/validation";

type Errors = Partial<Record<"name" | "email" | "photoURL" | "password", string>>;

export default function RegisterPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const photoURL = String(form.get("photoURL") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const found: Errors = {};
    const nameError = validateName(name);
    if (nameError) found.name = nameError;
    const emailError = validateEmail(email);
    if (emailError) found.email = emailError;
    const photoError = validatePhotoUrl(photoURL);
    if (photoError) found.photoURL = photoError;
    const passwordError = validatePassword(password);
    if (passwordError) found.password = passwordError;

    setErrors(found);
    const firstError = Object.values(found)[0];
    if (firstError) {
      toast.error(firstError);
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({
      name,
      email,
      password,
      image: photoURL,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Could not create your account. Please try again.");
      return;
    }

    toast.success("Welcome to Shohay! Your account is ready.");
    router.push("/");
    router.refresh();
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Shohay to create events and join the ones near you."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="name"
          name="name"
          label="Full name"
          placeholder="Your name"
          autoComplete="name"
          error={errors.name}
        />
        <FormField
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />
        <FormField
          id="photoURL"
          name="photoURL"
          label="Photo URL"
          placeholder="https://example.com/your-photo.jpg"
          autoComplete="off"
          error={errors.photoURL}
        />
        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          hint="At least 6 characters, with an uppercase and a lowercase letter."
          error={errors.password}
        />

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? <span className="loading loading-spinner loading-sm" /> : "Create account"}
        </button>
      </form>

      <div className="divider my-6 text-sm">or</div>
      <SocialLogin />
    </AuthShell>
  );
}