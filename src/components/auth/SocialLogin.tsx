"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { GithubIcon } from "@/components/SocialIcons";
import { signIn } from "@/lib/auth-client";
import { getRedirectTarget } from "@/lib/redirect";

export default function SocialLogin() {
  const [loading, setLoading] = useState(false);

  async function handleGithub() {
    setLoading(true);
    const { error } = await signIn.social({
      provider: "github",
      callbackURL: getRedirectTarget(),
    });
    // On success the browser leaves for GitHub, so we only get here on a failure.
    setLoading(false);
    if (error) {
      toast.error(error.message ?? "Could not sign in with GitHub.");
    }
  }

  return (
    <button
      type="button"
      onClick={handleGithub}
      disabled={loading}
      className="btn w-full"
    >
      {loading ? (
        <span className="loading loading-spinner loading-sm" />
      ) : (
        <GithubIcon className="size-5" />
      )}
      Continue with GitHub
    </button>
  );
}