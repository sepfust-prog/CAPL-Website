import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/76">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {item.href ? <Link href={item.href} className="hover:text-white">{item.label}</Link> : <span>{item.label}</span>}
          {index < items.length - 1 && <ChevronRight size={14} />}
        </span>
      ))}
    </nav>
  );
}
