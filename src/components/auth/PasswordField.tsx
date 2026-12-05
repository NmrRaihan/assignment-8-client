"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/components/icons";

interface PasswordFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  error?: string;
}

export default function PasswordField({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  hint,
  error,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          className={`input w-full pr-12 ${error ? "input-error" : ""}`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="btn btn-ghost btn-circle btn-sm absolute right-1.5 top-1/2 -translate-y-1/2"
        >
          {visible ? (
            <EyeOffIcon className="size-5" />
          ) : (
            <EyeIcon className="size-5" />
          )}
        </button>
      </div>
      {error ? (
        <p className="mt-1.5 text-sm text-error">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-sm text-base-content/60">{hint}</p>
      )}
    </div>
  );
}