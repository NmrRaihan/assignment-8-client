"use client";

import type { FormEvent } from "react";
import toast from "react-hot-toast";
import { MailIcon } from "@/components/icons";

export default function Newsletter() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    toast.success("Thanks for subscribing!");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-accent px-6 py-14 text-center text-primary-content sm:px-12">
        <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -right-8 size-52 rounded-full bg-white/10" />

        <div className="relative mx-auto max-w-xl">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-white/20">
            <MailIcon className="size-6" />
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-balance sm:text-4xl">
            Never miss a good deed
          </h2>
          <p className="mt-3 opacity-90">
            Get a short note when new events are added in your city. No spam,
            just the next chance to help.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              aria-label="Email address"
              className="input w-full flex-1 bg-base-100 text-base-content"
            />
            <button type="submit" className="btn btn-neutral">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}