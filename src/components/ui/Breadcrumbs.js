import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ivory/60">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-gold-light">{item.label}</span>
              ) : (
                <Link href={item.href} className="transition-colors hover:text-gold">{item.label}</Link>
              )}
              {!last && <ChevronRight className="size-3 text-ivory/30" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
