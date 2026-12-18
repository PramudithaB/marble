"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { leadServiceOptions } from "@/data/chatbot/suggested-questions";
import { contact } from "@/data/company";

const empty = { fullName: "", phone: "", email: "", service: "", location: "", area: "", message: "", website: "" };

const PHONE = /^[+()\d\s.-]{7,22}$/;
function validate(v, consent) {
  const e = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!PHONE.test(v.phone.trim()) || v.phone.replace(/\D/g, "").length < 9) e.phone = "Please enter a valid phone number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email, or leave it empty.";
  if (!v.service) e.service = "Please select a service.";
  if (v.location.trim().length < 2) e.location = "Please enter the property location.";
  if (!consent) e.consent = "Please confirm that Marble Doctor may contact you.";
  return e;
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-ink/60 px-3.5 py-2.5 text-[16px] text-ivory placeholder:text-ivory/30 transition-colors focus:outline-none sm:text-[0.85rem] ${
    err ? "border-[#e8a49c]/70" : "border-line focus:border-gold/70"
  }`;

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.7rem] font-medium tracking-wide text-ivory/60">
        {label} {optional ? <span className="text-ivory/35">(optional)</span> : <span className="text-gold" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[0.7rem] text-[#e8a49c]">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * In-chat enquiry form. Nothing is sent until the customer ticks consent and presses Send;
 * success is shown only when /api/chat/leads confirms the lead was stored or delivered.
 */
export default function LeadCaptureForm({ onCancel, onSubmitted }) {
  const reduce = useReducedMotion();
  const [values, setValues] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const first = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
    first.current?.focus();
  }, []);

  const set = (k) => (e) => {
    setValues((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };
  const a11y = (k) => ({ id: `md-lead-${k}`, name: k, "aria-invalid": errors[k] ? "true" : undefined, "aria-describedby": errors[k] ? `md-lead-${k}-error` : undefined });

  async function submit(e) {
    e.preventDefault();
    const found = validate(values, consent);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) {
      document.getElementById(`md-lead-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/chat/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent: true, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201 && data.ok) {
        onSubmitted(data);
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(data.error || "Sorry, your details couldn't be sent.");
    } catch {
      setServerError(`Couldn't connect. Please check your connection, or call ${contact.phone}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: 16 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-10 flex flex-col bg-ink-2"
      role="region"
      aria-labelledby="md-lead-title"
    >
      <div className="flex items-center gap-2 border-b border-line px-3 py-3">
        <button type="button" onClick={onCancel} aria-label="Back to chat" className="flex size-9 items-center justify-center rounded-full text-ivory/60 hover:bg-ivory/8 hover:text-gold-light">
          <ArrowLeft className="size-4.5" aria-hidden="true" />
        </button>
        <div>
          <h3 id="md-lead-title" className="font-display text-lg leading-tight text-ivory">Share your details</h3>
          <p className="text-[0.68rem] text-ivory/50">The Marble Doctor team can follow up on your requirement.</p>
        </div>
      </div>
      <form onSubmit={submit} noValidate className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-4">
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="md-lead-website">Leave empty</label>
          <input id="md-lead-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </div>
        <Field id="md-lead-fullName" label="Full Name" error={errors.fullName}>
          <input ref={first} {...a11y("fullName")} autoComplete="name" value={values.fullName} onChange={set("fullName")} className={inputCls(errors.fullName)} />
        </Field>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field id="md-lead-phone" label="Phone Number" error={errors.phone}>
            <input {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" value={values.phone} onChange={set("phone")} className={inputCls(errors.phone)} />
          </Field>
          <Field id="md-lead-email" label="Email Address" optional error={errors.email}>
            <input {...a11y("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} className={inputCls(errors.email)} />
          </Field>
        </div>
        <Field id="md-lead-service" label="Required Service" error={errors.service}>
          <select {...a11y("service")} value={values.service} onChange={set("service")} className={`${inputCls(errors.service)} [&>option]:bg-ink`}>
            <option value="">Select a service</option>
            {leadServiceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field id="md-lead-location" label="Property Location" error={errors.location}>
            <input {...a11y("location")} autoComplete="address-level2" placeholder="e.g. Colombo 07" value={values.location} onChange={set("location")} className={inputCls(errors.location)} />
          </Field>
          <Field id="md-lead-area" label="Approx. Floor Area" optional error={errors.area}>
            <input {...a11y("area")} placeholder="e.g. 1,000 sq ft" value={values.area} onChange={set("area")} className={inputCls(errors.area)} />
          </Field>
        </div>
        <Field id="md-lead-message" label="Additional Message" optional error={errors.message}>
          <textarea {...a11y("message")} rows={3} maxLength={2000} value={values.message} onChange={set("message")} className={`${inputCls(errors.message)} resize-none`} />
        </Field>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-[0.75rem] leading-relaxed text-ivory/75">
            <input
              id="md-lead-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors((s) => ({ ...s, consent: undefined }));
              }}
              aria-invalid={errors.consent ? "true" : undefined}
              aria-describedby={errors.consent ? "md-lead-consent-error" : undefined}
              className="mt-0.5 size-4 shrink-0 accent-[#c5a46d]"
            />
            <span>I agree that Marble Doctor (Pvt) Ltd may use these details to contact me about my enquiry.</span>
          </label>
          {errors.consent && (
            <p id="md-lead-consent-error" className="mt-1 text-[0.7rem] text-[#e8a49c]">
              {errors.consent}
            </p>
          )}
        </div>

        {serverError && (
          <p role="alert" className="rounded-xl border border-[#e8a49c]/40 bg-[#e8a49c]/10 px-3.5 py-2.5 text-[0.78rem] text-ivory">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3 text-[0.75rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-gold-light disabled:opacity-60"
        >
          {sending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {sending ? "Sending…" : "Send to Marble Doctor"}
        </button>
        <p className="flex items-center justify-center gap-1.5 pb-2 text-[0.65rem] text-ivory/40">
          <ShieldCheck className="size-3.5" aria-hidden="true" /> Sent securely. Never shown publicly.
        </p>
      </form>
    </motion.div>
  );
}
