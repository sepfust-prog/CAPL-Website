import { cn } from "@/utils/cn";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeader({ eyebrow, title, copy, align = "left", tone = "light" }: SectionHeaderProps) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className={cn("text-sm font-bold uppercase tracking-[0.28em]", dark ? "text-brand-gold" : "text-forest-700 dark:text-forest-100")}>{eyebrow}</p>}
      <h2 className={cn("mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl", dark ? "text-white" : "text-forest-900 dark:text-white")}>{title}</h2>
      {copy && <p className={cn("mt-5 text-base leading-8", dark ? "text-white/70" : "text-graphite/70 dark:text-white/68")}>{copy}</p>}
    </div>
  );
}
