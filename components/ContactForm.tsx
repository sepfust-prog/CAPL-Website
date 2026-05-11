"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const response = await fetch("/api/contact-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded border border-forest-900/10 bg-white p-6 shadow-premium dark:border-white/10 dark:bg-white/8">
      <input name="name" required placeholder="Full name" className="focus-ring rounded border border-forest-900/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10" />
      <input name="email" type="email" required placeholder="Email address" className="focus-ring rounded border border-forest-900/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10" />
      <input name="phone" placeholder="Phone" className="focus-ring rounded border border-forest-900/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10" />
      <select name="inquiryType" className="focus-ring rounded border border-forest-900/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10">
        <option>Industrial Supply</option>
        <option>Partnership</option>
        <option>Careers</option>
        <option>Media</option>
      </select>
      <textarea name="message" required rows={5} placeholder="Tell us about your requirement" className="focus-ring rounded border border-forest-900/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10" />
      <button disabled={status === "loading"} className="focus-ring rounded-full bg-forest-900 px-6 py-4 font-bold text-white transition hover:bg-forest-700 disabled:opacity-60">
        {status === "loading" ? "Submitting..." : "Submit Inquiry"}
      </button>
      {status === "success" && <p className="text-sm font-semibold text-forest-700 dark:text-forest-100">Thank you. Your inquiry has been saved.</p>}
      {status === "error" && <p className="text-sm font-semibold text-red-600">Strapi is not reachable yet. Start the CMS and try again.</p>}
    </form>
  );
}
