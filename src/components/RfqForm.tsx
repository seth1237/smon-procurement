"use client";

import { FormEvent, useState } from "react";

export function RfqForm({ variant = "home" }: { variant?: "home" | "mobile" }) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white p-6 text-ink">
        <p className="text-lg">Request received</p>
        <p className="mt-2 text-sm text-muted">
          Thank you. We will review the details and come back with next steps.
        </p>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5 bg-white p-5 text-ink">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Your name
          <input required name="name" autoComplete="name" className="field field-mobile" />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Phone number
          <input required name="phone" type="tel" autoComplete="tel" className="field field-mobile" />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          What you need
          <textarea required name="need" rows={4} className="field field-mobile" />
        </label>
        <button type="submit" className="h-[52px] border-0 bg-slate font-semibold text-white">
          Request a quote
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col justify-center gap-[18px]">
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Your name
        <input required name="name" autoComplete="name" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Organisation
        <input required name="organisation" autoComplete="organization" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Work email
        <input required type="email" name="email" autoComplete="email" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        What you need
        <textarea required name="need" rows={4} className="field" />
      </label>
      <button type="submit" className="h-[54px] border-0 bg-slate font-semibold text-white">
        Request a quote
      </button>
    </form>
  );
}
