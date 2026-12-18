import { quotationServiceOptions } from "@/data/services";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

/** Shared validation for the contact and quotation forms (client + server). */
export function validateEnquiry(values, kind = "contact") {
  const errors = {};
  const v = (k) => (values[k] ?? "").toString().trim();
  if (!v("firstName")) errors.firstName = "Please enter your first name.";
  if (v("firstName").length > 80) errors.firstName = "First name is too long.";
  if (v("lastName").length > 80) errors.lastName = "Last name is too long.";
  if (!v("email")) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(v("email"))) errors.email = "Please enter a valid email address.";
  if (v("phone") && !PHONE.test(v("phone"))) errors.phone = "Please enter a valid phone number.";
  if (kind === "quotation" && !quotationServiceOptions.includes(v("service"))) errors.service = "Please select a service.";
  if (kind === "contact" && v("subject").length > 160) errors.subject = "Subject is too long.";
  if (!v("message")) errors.message = "Please enter a message.";
  else if (v("message").length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (v("message").length > 5000) errors.message = "Message is too long.";
  return errors;
}
