"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { enquiryTypes, isEnquiryType, type EnquiryType } from "@/lib/enquiries";

export function RfqForm({ variant = "home" }: { variant?: "home" | "mobile" }) {
  const params = useSearchParams();
  const router = useRouter();
  const requested = params.get("intent") ?? "quote";
  const intent: EnquiryType = isEnquiryType(requested) ? requested : "quote";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const copy = enquiryTypes[intent];
  const mobile = variant === "mobile";

  function choose(next: EnquiryType) {
    const query = next === "quote" ? "" : `?intent=${next}`;
    router.replace(`/${query}#contact`, { scroll: false });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: intent,
          name: data.get("name"),
          organisation: data.get("organisation"),
          email: data.get("email"),
          phone: data.get("phone"),
          need: data.get("need"),
          website: data.get("website"),
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error || "The message could not be sent.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "The message could not be sent.");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-white p-6 text-ink">
        <p className="text-lg">Request received</p>
        <p className="mt-2 text-sm text-muted">
          Thank you. We will review the details and come back with next steps.
        </p>
      </div>
    );
  }

  const field = mobile ? "field field-mobile" : "field";

  return (
    <form onSubmit={onSubmit} className={mobile ? "flex flex-col gap-3.5 bg-white p-5 text-ink" : "flex flex-col justify-center gap-[18px]"}>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-0 w-0 opacity-0" />
      <label className={mobile ? "flex flex-col gap-1.5 text-[13px] font-semibold" : "flex flex-col gap-1.5 text-sm font-semibold"}>
        I am writing about
        <select
          name="type"
          className={field}
          value={intent}
          onChange={(event) => choose(event.target.value as EnquiryType)}
        >
          {Object.entries(enquiryTypes).map(([key, item]) => (
            <option key={key} value={key}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className={mobile ? "flex flex-col gap-1.5 text-[13px] font-semibold" : "flex flex-col gap-1.5 text-sm font-semibold"}>
        Your name
        <input required name="name" autoComplete="name" className={field} />
      </label>
      {!mobile && (
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Organisation
          <input required name="organisation" autoComplete="organization" className={field} />
        </label>
      )}
      {mobile ? (
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Phone number
          <input required name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
      ) : (
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Work email
          <input required type="email" name="email" autoComplete="email" className={field} />
        </label>
      )}
      {!mobile && intent !== "quote" && (
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Phone number
          <input required name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
      )}
      <label className={mobile ? "flex flex-col gap-1.5 text-[13px] font-semibold" : "flex flex-col gap-1.5 text-sm font-semibold"}>
        {copy.message}
        <textarea required name="need" rows={4} className={field} />
      </label>
      {error && <p className="text-sm text-red">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className={mobile ? "h-[52px] border-0 bg-slate font-semibold text-white disabled:opacity-70" : "h-[54px] border-0 bg-slate font-semibold text-white disabled:opacity-70"}
      >
        {status === "sending" ? "Sending…" : copy.button}
      </button>
    </form>
  );
}
