"use client";

import { Send } from "lucide-react";

export function Newsletter() {
  return (
    <form className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        placeholder="Corporate email"
        className="focus-ring min-h-12 flex-1 rounded-full border border-forest-900/10 bg-white px-5 text-sm dark:border-white/10 dark:bg-white/10"
      />
      <button type="submit" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest-900 px-6 text-sm font-bold text-white dark:bg-forest-500">
        Subscribe <Send size={16} />
      </button>
    </form>
  );
}
