"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";
import { SITE, socialLinks } from "@/constant/constant";

// The values typed into the form
interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// What the form is doing right now
type FormStatus = "idle" | "sending" | "success" | "error";

// The reply we expect back from Web3Forms
interface Web3FormsResponse {
  success: boolean;
  message: string;
}

const initialForm: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

// Your free Web3Forms access key. It is read from .env.local (and from
// Vercel's Environment Variables once the site is live).
const ACCESS_KEY: string | undefined = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const inputClass =
  "w-full rounded-lg bg-[#363659] px-4 py-3 text-sm text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-cyan-300 disabled:opacity-60";

const Contact = () => {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  // Keep the state in sync with what the visitor types
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Send the message to Web3Forms, which forwards it to your Gmail
  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    // Hidden "honeypot" field: real people never fill it, spam bots do
    const formData = new FormData(e.currentTarget);
    if (formData.get("botcheck")) {
      return;
    }

    if (!ACCESS_KEY) {
      setStatus("error");
      setFeedback(
        `The form is not set up yet. Please email me at ${SITE.email}.`,
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: "Portfolio Contact Form",
          subject: `Portfolio: ${form.subject}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const result: Web3FormsResponse = await response.json();

      if (result.success) {
        setStatus("success");
        setFeedback("Thank you! Your message was sent. I will reply soon.");
        setForm(initialForm);
      } else {
        setStatus("error");
        setFeedback(
          `Something went wrong. Please email me at ${SITE.email} instead.`,
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Could not send the message. Please check your internet or email me at ${SITE.email}.`,
      );
    }
  };

  const sending: boolean = status === "sending";

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto w-[90%] max-w-7xl">
        <h2
          data-aos="fade-up"
          className="text-center text-3xl font-bold text-white md:text-4xl"
        >
          Get In <span className="text-cyan-200">Touch</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: details + socials */}
          <div data-aos="fade-right">
            <h3 className="text-2xl font-semibold text-white">
              Let&apos;s build something together
            </h3>
            <p className="mt-3 text-gray-400">
              Open to internships, freelance work and collaborations on web and
              enterprise-systems projects.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-center space-x-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-800 text-cyan-200">
                  <FaEnvelope />
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-white transition-colors hover:text-cyan-300"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center space-x-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-800 text-cyan-200">
                  <FaMapMarkerAlt />
                </span>
                <span className="text-white">{SITE.location}</span>
              </li>
              <li className="flex items-center space-x-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-800 text-cyan-200">
                  <FaGlobe />
                </span>
                <span className="text-white">{SITE.domain}</span>
              </li>
            </ul>

            <div className="mt-8 flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-800 text-white transition-all duration-200 hover:bg-blue-900 hover:text-cyan-300"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <form
            data-aos="fade-left"
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl bg-[#131332] p-6 shadow-lg md:p-8"
          >
            {/* Hidden honeypot field to catch spam bots */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              disabled={sending}
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              disabled={sending}
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              disabled={sending}
              value={form.subject}
              onChange={handleChange}
              className={inputClass}
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={6}
              required
              disabled={sending}
              value={form.message}
              onChange={handleChange}
              className={inputClass}
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-lg bg-blue-800 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>

            {/* Success / error message */}
            {feedback ? (
              <p
                role="status"
                aria-live="polite"
                className={`text-center text-sm ${
                  status === "success" ? "text-cyan-300" : "text-red-400"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;