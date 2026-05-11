import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-shell grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <p className="font-display text-8xl font-black text-forest-900 dark:text-white">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-graphite/68 dark:text-white/64">The page may have moved or is still being prepared in the CMS.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-forest-900 px-6 py-3 font-bold text-white">Back to Home</Link>
      </div>
    </section>
  );
}
