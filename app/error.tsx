"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="section-shell grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <h1 className="font-display text-3xl font-bold text-forest-900 dark:text-white">Something needs another try.</h1>
        <p className="mt-3 text-graphite/68 dark:text-white/64">The site shell is fine, but this route hit an unexpected render issue.</p>
        <button onClick={reset} className="mt-8 rounded-full bg-forest-900 px-6 py-3 font-bold text-white">Try Again</button>
      </div>
    </section>
  );
}
