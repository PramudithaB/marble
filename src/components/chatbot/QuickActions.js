"use client";

import Link from "next/link";
import { FileText, LayoutGrid, Mail, Phone } from "lucide-react";
import { contact } from "@/data/company";

const cls =
  "inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-ink/50 px-3 py-1.5 text-[0.72rem] font-medium text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-ink";

export default function QuickActions({ onQuote, onNavigate, compact = false }) {
  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "" : "mt-1"}`}>
      <Link href="/services/" onClick={onNavigate} className={cls}>
        <LayoutGrid className="size-3.5" aria-hidden="true" /> Explore Our Services
      </Link>
      <button type="button" onClick={onQuote} className={cls}>
        <FileText className="size-3.5" aria-hidden="true" /> Request a Quotation
      </button>
      <a href={contact.phoneHref} className={cls}>
        <Phone className="size-3.5" aria-hidden="true" /> Call Our Team
      </a>
      <Link href="/contact-us/" onClick={onNavigate} className={cls}>
        <Mail className="size-3.5" aria-hidden="true" /> Contact Us
      </Link>
    </div>
  );
}
