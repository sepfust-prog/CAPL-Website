"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { cn } from "@/utils/cn";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Solutions", "/solutions"],
  ["Plants", "/plants"],
  ["Team", "/team"],
  ["Blogs", "/blogs"],
  ["Articles", "/articles"],
  ["Contact", "/contact"]
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-50 transition-all", scrolled && "glass-nav")}>
      <nav className="section-shell flex h-20 items-center justify-between">
        <Link href="/" className="focus-ring rounded-sm">
          <Logo className="w-[174px] sm:w-[218px]" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="focus-ring rounded text-sm font-semibold text-graphite/78 transition hover:text-brand-navy dark:text-white/76 dark:hover:text-brand-gold"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={() => setDark((value) => !value)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-brand-navy/10 bg-white text-brand-navy transition hover:border-brand-gold hover:bg-brand-gold-soft dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            href="/contact"
            className="focus-ring hidden rounded-full bg-brand-navy px-5 py-3 text-sm font-bold text-white shadow-premium transition hover:bg-brand-navy-dark sm:inline-flex"
          >
            Start an Inquiry
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-brand-navy/10 bg-white text-brand-navy lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-brand-navy/10 bg-white lg:hidden dark:border-white/10 dark:bg-brand-navy-dark">
          <div className="section-shell grid gap-1 py-4">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded px-2 py-3 font-semibold">
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
