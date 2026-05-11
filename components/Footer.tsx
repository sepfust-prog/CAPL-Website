import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-brand-navy-dark text-white">
      <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="w-[220px]" />
          <p className="mt-5 max-w-md text-sm leading-7 text-white/72">
            Sustainable ethanol manufacturing, biofuel innovation, and green industrial growth for a cleaner energy future.
          </p>
        </div>
        <div>
          <p className="font-display font-bold">Company</p>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <Link href="/about">About</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/plants">Plants</Link>
            <Link href="/team">Leadership</Link>
          </div>
        </div>
        <div>
          <p className="font-display font-bold">Knowledge</p>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <Link href="/blogs">Blogs</Link>
            <Link href="/articles">Articles</Link>
            <Link href="/contact">Careers</Link>
            <Link href="/contact">Investor Inquiry</Link>
          </div>
        </div>
        <div>
          <p className="font-display font-bold">Contact</p>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <span className="flex items-center gap-2"><MapPin size={16} /> Cuttack, Odisha</span>
            <span className="flex items-center gap-2"><Mail size={16} /> info@capl.co.in</span>
            <span className="flex items-center gap-2"><Phone size={16} /> +91 00000 00000</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright {new Date().getFullYear()} CAPL. All rights reserved.</span>
          <span className="flex items-center gap-2 text-brand-gold"><Leaf size={16} /> Built for a renewable energy future.</span>
        </div>
      </div>
    </footer>
  );
}
