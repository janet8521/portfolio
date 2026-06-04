"use client";

import { useState } from "react";
import {
  FaEnvelope,
  FaLocationDot,
  FaShareNodes,
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { EMAIL } from "@/lib/data";
import Reveal from "./Reveal";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const isEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

const contactSocials = [
  { label: "GitHub", href: "https://github.com/janke201", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
  { label: "Twitter / X", href: "https://twitter.com/", Icon: FaXTwitter },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ text: string; ok: boolean } | null>(
    null
  );

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!isEmail(form.email)) next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setStatus({
      text: "Opening your email app… thank you for reaching out!",
      ok: true,
    });
    setForm({ name: "", email: "", message: "" });
  };

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-[10px] border-[1.5px] bg-cream px-4 py-[13px] text-[15px] text-ink transition-all duration-300 focus:border-gold focus:bg-white focus:shadow-[0_0_0_3px_rgba(212,175,55,0.18)] focus:outline-none ${
      errors[field] ? "border-[#c0392b]" : "border-[#e3d6d8]"
    }`;

  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-[90px]">
      <Reveal as="h2" className="section-title relative mb-3.5 text-center font-display text-[clamp(30px,5vw,44px)] text-burgundy-dark">
        Contact Me
      </Reveal>
      <Reveal as="p" className="mb-[50px] text-center text-muted">
        Let&apos;s collaborate! Reach out for projects or opportunities.
      </Reveal>

      <div className="mt-5 grid gap-[50px] md:grid-cols-[1fr_1.3fr]">
        {/* Contact info */}
        <Reveal className="flex flex-col gap-7">
          <div className="flex items-start gap-[18px]">
            <i className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-burgundy text-xl text-gold">
              <FaEnvelope />
            </i>
            <div>
              <h4 className="mb-0.5 text-burgundy-dark">Email</h4>
              <a
                href={`mailto:${EMAIL}`}
                className="text-muted hover:text-gold"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-[18px]">
            <i className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-burgundy text-xl text-gold">
              <FaLocationDot />
            </i>
            <div>
              <h4 className="mb-0.5 text-burgundy-dark">Location</h4>
              <p className="text-muted">Nairobi, Kenya</p>
            </div>
          </div>

          <div className="flex items-start gap-[18px]">
            <i className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-burgundy text-xl text-gold">
              <FaShareNodes />
            </i>
            <div>
              <h4 className="mb-0.5 text-burgundy-dark">Social</h4>
              <div className="mt-1.5 flex gap-4">
                {contactSocials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={label}
                    className="grid h-[38px] w-[38px] place-items-center rounded-full border border-burgundy/15 bg-cream text-burgundy transition-all duration-300 hover:-translate-y-[3px] hover:bg-burgundy hover:text-gold"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-card bg-white p-[34px] shadow-card"
          >
            <div className="mb-5">
              <label
                htmlFor="name"
                className="mb-[7px] block text-sm font-medium text-burgundy-dark"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputClass("name")}
              />
              <small className="mt-[5px] block min-h-[14px] text-[12.5px] text-[#c0392b]">
                {errors.name}
              </small>
            </div>

            <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-[7px] block text-sm font-medium text-burgundy-dark"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass("email")}
              />
              <small className="mt-[5px] block min-h-[14px] text-[12.5px] text-[#c0392b]">
                {errors.email}
              </small>
            </div>

            <div className="mb-5">
              <label
                htmlFor="message"
                className="mb-[7px] block text-sm font-medium text-burgundy-dark"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className={`${inputClass("message")} resize-y`}
              />
              <small className="mt-[5px] block min-h-[14px] text-[12.5px] text-[#c0392b]">
                {errors.message}
              </small>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-gold px-[30px] py-[13px] text-[15px] font-semibold text-burgundy-deep transition-all duration-300 hover:-translate-y-[3px] hover:bg-gold-light hover:shadow-[0_8px_20px_rgba(212,175,55,0.35)]"
            >
              Send Message
            </button>

            {status && (
              <p
                role="status"
                className={`mt-3.5 text-center text-sm font-medium ${
                  status.ok ? "text-[#1e7d4f]" : "text-[#c0392b]"
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
