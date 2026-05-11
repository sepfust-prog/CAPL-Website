import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="bg-forest-900 text-white">
      <div className="section-shell py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_auto]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-forest-100">Partner with CAPL</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-black sm:text-5xl">Build a cleaner supply chain with sustainable ethanol and biofuel expertise.</h2>
          </div>
          <Link href="/contact" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-forest-900 transition hover:bg-forest-50">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
