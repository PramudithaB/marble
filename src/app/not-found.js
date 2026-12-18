import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="marble-dark grain flex min-h-[90svh] items-center pt-32 pb-20">
      <div className="container-luxe text-center">
        <p className="font-display text-[9rem] leading-none text-gold-gradient sm:text-[13rem]">404</p>
        <h1 className="mt-4 text-4xl text-ivory sm:text-5xl">This surface could not be found</h1>
        <p className="mx-auto mt-5 max-w-md text-muted">The page you are looking for may have moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {[
            ["Home", "/"],
            ["Services", "/services/"],
            ["Works", "/works/"],
            ["Contact Us", "/contact-us/"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="inline-flex items-center gap-2 border border-ivory/25 px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold">
              {label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
