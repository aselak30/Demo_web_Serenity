"use client";
import { useState } from "react";
import { MessageCircle, Mail } from "lucide-react";
import { treatments } from "@/lib/data";
import { site, waLink } from "@/lib/site";

type Values = { name: string; email: string; phone: string; service: string; date: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", email: "", phone: "", service: "", date: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address, like name@example.com.";
  if (!/^\+?[0-9\s\-()]{7,18}$/.test(v.phone)) e.phone = "Enter a phone number with 7 to 15 digits.";
  if (!v.service) e.service = "Choose a service.";
  if (!v.date) e.date = "Choose a preferred date.";
  else if (new Date(v.date) < new Date(new Date().toDateString())) e.date = "Choose today or a future date.";
  if (v.message.length > 600) e.message = "Keep your message under 600 characters.";
  return e;
}

export default function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [v, setV] = useState<Values>({ ...empty, service: defaultService });
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<string | null>(null);
  const set = (k: keyof Values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: ev.target.value });
  const serviceName = treatments.find((t) => t.slug === v.service)?.name ?? v.service;
  const summary = `Name: ${v.name}\nPhone: ${v.phone}\nService: ${serviceName}\nPreferred date: ${v.date}\n\n${v.message}`;

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    // No backend: hand the validated request to the visitor's own email app.
    setReady(`mailto:${site.email}?subject=${encodeURIComponent(`Booking enquiry: ${serviceName}`)}&body=${encodeURIComponent(summary)}`);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Booking enquiry: ${serviceName}`)}&body=${encodeURIComponent(summary)}`;
  }

  const Field = ({ id, label, error, children }: { id: keyof Values; label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label htmlFor={`f-${id}`} className="mb-1.5 block text-sm font-medium text-olive-dark">{label}</label>
      {children}
      {error && <p id={`e-${id}`} role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
  const aria = (k: keyof Values) => ({ id: `f-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_1px_0_#E4D8C0] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}><input {...aria("name")} className="field" autoComplete="name" value={v.name} onChange={set("name")} /></Field>
        <Field id="email" label="Email" error={errors.email}><input {...aria("email")} type="email" className="field" autoComplete="email" value={v.email} onChange={set("email")} /></Field>
        <Field id="phone" label="Phone" error={errors.phone}><input {...aria("phone")} type="tel" className="field" autoComplete="tel" value={v.phone} onChange={set("phone")} /></Field>
        <Field id="date" label="Preferred date" error={errors.date}><input {...aria("date")} type="date" className="field" value={v.date} onChange={set("date")} /></Field>
      </div>
      <Field id="service" label="Preferred service" error={errors.service}>
        <select {...aria("service")} className="field" value={v.service} onChange={set("service")}>
          <option value="">Select a treatment</option>
          {treatments.map((t) => <option key={t.slug} value={t.slug}>{t.name} ({t.duration})</option>)}
        </select>
      </Field>
      <Field id="message" label="Message (optional)" error={errors.message}>
        <textarea {...aria("message")} rows={4} className="field" value={v.message} onChange={set("message")} placeholder="Preferred time, pressure, allergies or anything we should know." />
      </Field>
      <button type="submit" className="btn-primary w-full"><Mail className="h-4 w-4" aria-hidden />Send enquiry by email</button>
      <a href={waLink(`Hello, I'd like to book: ${serviceName || "a treatment"}${v.date ? ` on ${v.date}` : ""}.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
        <MessageCircle className="h-4 w-4" aria-hidden />Enquire on WhatsApp
      </a>
      <p className="text-xs leading-relaxed text-ink/60" aria-live="polite">
        {ready ? <>Your email app should open with your details filled in. Nothing is sent or saved until you press send there. <a className="underline" href={ready}>Open it again</a>.</> : "This demo has no booking system. Submitting checks your details, then opens a prefilled email to the studio. Nothing is stored."}
      </p>
    </form>
  );
}
