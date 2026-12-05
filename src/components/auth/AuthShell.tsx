import type { ReactNode } from "react";
import { CheckIcon, LeafIcon } from "@/components/icons";

interface AuthShellProps {
  title: string;
  subtitle: string;
  footer: ReactNode;
  children: ReactNode;
}

const points = [
  "Join an event in one click",
  "Create events for your own neighbourhood",
  "Keep everything you joined in one place",
];

export default function AuthShell({
  title,
  subtitle,
  footer,
  children,
}: AuthShellProps) {
  return (
    <main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
      <aside className="relative hidden overflow-hidden rounded-3xl bg-linear-to-br from-primary to-accent p-10 text-primary-content lg:block">
        <div className="absolute -right-12 -top-12 size-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-10 size-56 rounded-full bg-white/10" />

        <div className="relative">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white/20">
            <LeafIcon className="size-8" />
          </span>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-balance">
            Good things happen when neighbours show up.
          </h2>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/25">
                  <CheckIcon className="size-4" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="mx-auto w-full max-w-md">
        <h1 className="font-display text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-base-content/70">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-sm text-base-content/70">{footer}</p>
      </section>
    </main>
  );
}