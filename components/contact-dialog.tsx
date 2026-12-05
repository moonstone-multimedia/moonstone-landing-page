"use client";

import { useState } from "react";
import { Modal } from "@/components/modal";
import { validateEmail, validatePhone } from "@/lib/validate";

export type Contact = { email: string; phone: string };

const eyebrow =
  "font-mono text-[11px] leading-[13.2px] tracking-[0.66px] uppercase";
const buttonText = "text-[15px] leading-[18px] font-medium";

function Field({
  id,
  label,
  type,
  autoComplete,
  inputMode,
  placeholder,
  value,
  error,
  onChange,
  onBlur,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
  inputMode: "email" | "tel";
  placeholder: string;
  value: string;
  error: string | null;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm leading-[16.8px] font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="h-12 w-full rounded-full border border-ink bg-white px-4 text-base font-light placeholder:text-ink/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      />
      {error && (
        <p id={`${id}-error`} className="px-4 text-sm leading-[16.8px] text-live">
          {error}
        </p>
      )}
    </div>
  );
}

/** "Stay in the loop." form. `onSubmit` resolves to an error message, or null when the contact was saved. */
export function ContactDialog({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (contact: Contact) => Promise<string | null>;
}) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="contact-title">
      <ContactForm onClose={onClose} onSubmit={onSubmit} />
    </Modal>
  );
}

function ContactForm({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (contact: Contact) => Promise<string | null>;
}) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState({ email: false, phone: false });
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  // blur-first: an error shows once the field was left (or on submit), and clears as soon as it is fixed
  const emailError = touched.email ? validateEmail(email) : null;
  const phoneError = touched.phone ? validatePhone(phone) : null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ email: true, phone: true });
    if (validateEmail(email) || validatePhone(phone)) return;
    setSending(true);
    setFailure(null);
    const error = await onSubmit({ email: email.trim(), phone: phone.trim() });
    setSending(false);
    if (error) setFailure(error);
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className={eyebrow}>Registration</p>
        <h2
          id="contact-title"
          className="text-[36px] leading-[43.2px] font-light tracking-[-1px] md:text-[40px] md:leading-[48px] md:tracking-[-1.44px]"
        >
          Stay in the loop.
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        <Field
          id="email"
          label="Your Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com"
          value={email}
          error={emailError}
          onChange={setEmail}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        <Field
          id="phone"
          label="Your phone number"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+1 (555) 000-0000"
          value={phone}
          error={phoneError}
          onChange={setPhone}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
        />
      </div>

      {failure && (
        <p role="alert" className="text-sm leading-[16.8px] text-live">
          {failure}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <button
          type="submit"
          disabled={sending}
          className={`${buttonText} h-12 w-full cursor-pointer rounded-full bg-ink text-pampas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-70`}
        >
          {sending ? "Sending…" : "Submit"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className={`${buttonText} h-11 w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
