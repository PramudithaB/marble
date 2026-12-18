"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { validateEnquiry } from "@/lib/validateEnquiry";
import { quotationServiceOptions } from "@/data/services";
import { contact } from "@/data/company";

const empty = { firstName: "", lastName: "", email: "", phone: "", subject: "", service: "", message: "", website: "" };

function Field({ id, label, error, required, children }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="eyebrow mb-3 block text-ivory/60">
        {label} {required && <span className="text-gold" aria-hidden="true">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 flex items-center gap-1.5 text-xs text-[#e8a49c]"
          >
            <AlertCircle className="size-3.5" aria-hidden="true" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (err) =>
  `w-full border-0 border-b bg-transparent px-0 py-3 text-base text-ivory placeholder:text-ivory/30 transition-colors focus:ring-0 focus:outline-none ${
    err ? "border-[#e8a49c]" : "border-line focus:border-gold"
  }`;

/**
 * Original form fields — Contact: First Name, Last Name, Email, Phone Number, Subject, Message.
 * Quotation: First Name, Last Name, Email, Phone Number, Select Service, Message.
 */
export default function EnquiryForm({ kind = "contact" }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState("");

  const set = (k) => (e) => {
    setValues((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validateEnquiry(values, kind);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${kind}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message);
      }
      setStatus("success");
      setServerMessage(data.message);
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setServerMessage(err.message || "");
    }
  }

  const a11y = (k) => ({
    id: `${kind}-${k}`,
    name: k,
    "aria-invalid": errors[k] ? "true" : undefined,
    "aria-describedby": errors[k] ? `${kind}-${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {/* honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Leave this field empty</label>
        <input id={`${kind}-website`} tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>

      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <Field id={`${kind}-firstName`} label="First Name" required error={errors.firstName}>
          <input {...a11y("firstName")} autoComplete="given-name" placeholder="First Name" value={values.firstName} onChange={set("firstName")} className={inputCls(errors.firstName)} />
        </Field>
        <Field id={`${kind}-lastName`} label="Last Name" error={errors.lastName}>
          <input {...a11y("lastName")} autoComplete="family-name" placeholder="Last Name" value={values.lastName} onChange={set("lastName")} className={inputCls(errors.lastName)} />
        </Field>
        <Field id={`${kind}-email`} label="Email" required error={errors.email}>
          <input {...a11y("email")} type="email" autoComplete="email" placeholder="Email Address" value={values.email} onChange={set("email")} className={inputCls(errors.email)} />
        </Field>
        <Field id={`${kind}-phone`} label="Phone Number" error={errors.phone}>
          <input {...a11y("phone")} type="tel" autoComplete="tel" placeholder="Mobile Number" value={values.phone} onChange={set("phone")} className={inputCls(errors.phone)} />
        </Field>
        {kind === "quotation" ? (
          <div className="sm:col-span-2">
            <Field id={`${kind}-service`} label="Select Service" required error={errors.service}>
              <select {...a11y("service")} value={values.service} onChange={set("service")} className={`${inputCls(errors.service)} appearance-none [&>option]:bg-ink`}>
                <option value="">Select Service</option>
                {quotationServiceOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        ) : (
          <div className="sm:col-span-2">
            <Field id={`${kind}-subject`} label="Subject" error={errors.subject}>
              <input {...a11y("subject")} placeholder="Type here..." value={values.subject} onChange={set("subject")} className={inputCls(errors.subject)} />
            </Field>
          </div>
        )}
        <div className="sm:col-span-2">
          <Field id={`${kind}-message`} label="Message" required error={errors.message}>
            <textarea {...a11y("message")} rows={5} placeholder="Type here..." value={values.message} onChange={set("message")} className={`${inputCls(errors.message)} resize-y`} />
          </Field>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 bg-gold px-9 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-gold-light disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {status === "sending" ? "Sending…" : "Submit Form"}
          {status !== "sending" && <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}
        </button>
        <p className="text-xs text-ivory/45">
          <span className="text-gold">*</span> Required fields
        </p>
      </div>

      <div aria-live="polite" className="mt-8">
        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-3 border border-gold/40 bg-gold/10 p-5 text-sm text-ivory">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
              <p>{serverMessage || "Thank you — your message has been sent. Our team will get back to you shortly."}</p>
            </motion.div>
          )}
          {status === "error" && (
            <motion.div key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-3 border border-[#e8a49c]/50 bg-[#e8a49c]/10 p-5 text-sm text-ivory">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#e8a49c]" aria-hidden="true" />
              <p>
                {serverMessage || "Sorry, your message could not be sent."} Please call{" "}
                <a href={contact.phoneHref} className="text-gold underline">{contact.phone}</a> or email{" "}
                <a href={`mailto:${contact.email}`} className="text-gold underline">{contact.email}</a>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
