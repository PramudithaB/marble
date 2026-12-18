import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const styles = {
  gold: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-ivory/30 text-ivory hover:border-gold hover:text-gold",
  "outline-dark": "border border-ink/25 text-ink hover:border-gold hover:text-[#8a6d3f]",
  ghost: "text-gold hover:text-gold-light px-0!",
};

export default function Button({ href, children, variant = "gold", icon = true, className = "", external, ...rest }) {
  const cls = `group relative inline-flex items-center gap-3 overflow-hidden px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="relative z-10 size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
