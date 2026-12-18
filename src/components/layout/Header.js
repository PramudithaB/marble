"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { company, contact, social } from "@/data/company";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close menus on navigation (derived during render instead of an effect)
  if (openedAt !== pathname) {
    setOpenedAt(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && (setMobileOpen(false), setMegaOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const solid = scrolled || megaOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${
        solid ? "border-b border-line/70 bg-ink/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/* Top utility bar (original header carried phone + email) */}
      <div
        className={`hidden overflow-hidden border-b border-ivory/10 transition-[max-height,opacity] duration-500 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="container-luxe flex h-10 items-center justify-between text-[0.7rem] tracking-[0.14em] text-ivory/60">
          <div className="flex items-center gap-7">
            <a href={contact.phoneHref} className="flex items-center gap-2 transition-colors hover:text-gold">
              <Phone className="size-3.5 text-gold" aria-hidden="true" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 transition-colors hover:text-gold">
              <Mail className="size-3.5 text-gold" aria-hidden="true" /> {contact.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="size-3.5 text-gold" aria-hidden="true" /> {contact.address}
            </span>
          </div>
          <ul className="flex items-center gap-6 uppercase">
            {social.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container-luxe flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-20 lg:h-24"}`}>
        <Link href="/" aria-label={`${company.name} — home`} className="relative shrink-0">
          <Image
            src={company.logo.light}
            alt={`${company.legalName} logo`}
            width={1035}
            height={241}
            priority
            className={`w-auto transition-[height] duration-500 ${scrolled ? "h-10" : "h-11 lg:h-12"}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              if (item.children) {
                return (
                  <li key={item.href} onMouseEnter={() => setMegaOpen(true)}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`relative px-3.5 py-3 text-[0.74rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                          active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="mega-services"
                        aria-label="Show services"
                        onClick={() => setMegaOpen((v) => !v)}
                        className="-ml-2 p-1 text-ivory/60 hover:text-gold"
                      >
                        <ChevronDown className={`size-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href} onMouseEnter={() => setMegaOpen(false)}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block px-3.5 py-3 text-[0.74rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                      active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-1.5 h-px origin-left bg-gold transition-transform duration-500 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.phoneHref}
            className="hidden items-center gap-2.5 border border-ivory/20 px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold md:inline-flex"
          >
            <Phone className="size-3.5" aria-hidden="true" /> Call Now
          </a>
          <Link
            href="/quotation/"
            className="hidden items-center gap-2 bg-gold px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:bg-gold-light sm:inline-flex"
          >
            Free Quote <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-ivory/20 text-ivory xl:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Services mega menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="mega-services"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-ink/97 backdrop-blur-xl xl:block"
          >
            <div className="container-luxe grid grid-cols-[1fr_3fr] gap-12 py-10">
              <div className="border-r border-line pr-10">
                <p className="eyebrow text-gold">Our Services</p>
                <p className="mt-4 font-display text-3xl leading-tight text-ivory">{company.tagline}</p>
                <Link href="/services/" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light">
                  All services <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <ul className="grid grid-cols-4 gap-6">
                {mainNav.find((n) => n.children).children.map((child) => (
                  <li key={child.href}>
                    <Link href={child.href} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={child.image.src}
                          alt=""
                          fill
                          sizes="20vw"
                          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-ink/20 transition-colors duration-500 group-hover:bg-transparent" />
                      </div>
                      <p className="mt-4 font-display text-xl text-ivory transition-colors group-hover:text-gold">{child.label}</p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">{child.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="marble-dark absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto border-l border-line"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-20 items-center justify-between px-6">
                <Image src={company.logo.light} alt={`${company.legalName} logo`} width={1035} height={241} className="h-10 w-auto" />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex size-11 items-center justify-center border border-ivory/20 text-ivory"
                >
                  <X className="size-5" />
                </button>
              </div>
              <motion.ul
                className="flex-1 px-6 pt-6"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
              >
                {mainNav.map((item) => (
                  <motion.li
                    key={item.href}
                    variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      className={`block py-4 font-display text-3xl ${isActive(pathname, item.href) ? "text-gold" : "text-ivory"}`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="-mt-1 pb-4 pl-1">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-1.5 text-sm text-muted hover:text-gold">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
              <div className="space-y-3 px-6 py-8">
                <a href={contact.phoneHref} className="flex items-center justify-center gap-2 border border-ivory/20 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory">
                  <Phone className="size-4" aria-hidden="true" /> Call {contact.phone}
                </a>
                <Link href="/quotation/" className="flex items-center justify-center gap-2 bg-gold py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                  Request A Quote <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
