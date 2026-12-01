"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/section-heading";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "dniloy134@gmail.com",
    href: "mailto:dniloy134@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1893 567193",
    href: "tel:+8801893567193",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Sector-10, Uttara, Dhaka-1230",
    href: "#",
  },
];

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/niloydebnath-1",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/niloy-debnath-141929365/",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:dniloy134@gmail.com",
  },
];

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fallbackMailto, setFallbackMailto] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const honey = String(formData.get("_honey") || "").trim();

    setStatus("submitting");
    setErrorMessage("");

    const mailtoHref = `mailto:dniloy134@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;
    setFallbackMailto(mailtoHref);

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, _honey: honey }),
      });

      const apiData = (await apiRes.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        needsClientFallback?: boolean;
      } | null;

      if (apiRes.ok && apiData?.ok) {
        form.reset();
        setStatus("success");
        return;
      }

      if (!apiData?.needsClientFallback) {
        setErrorMessage(
          apiData?.error || "Could not send message. Please try again."
        );
        setStatus("error");
        return;
      }

      // Optional browser-side Formspree relay if public ID is configured
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
      if (formspreeId) {
        const fpRes = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (fpRes.ok) {
          form.reset();
          setStatus("success");
          return;
        }
      }

      // Last-resort browser AJAX relay via FormSubmit (allow up to 60s when FormSubmit SMTP queue is slow)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);
      try {
        const fsRes = await fetch(
          "https://formsubmit.co/ajax/dniloy134@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              subject,
              message,
              _subject: "Portfolio Contact Form",
              _captcha: "false",
            }),
            signal: controller.signal,
          }
        );

        const fsData = (await fsRes.json().catch(() => null)) as {
          success?: string | boolean;
          message?: string;
        } | null;

        if (fsRes.ok && String(fsData?.success) === "true") {
          form.reset();
          setStatus("success");
          return;
        }

        if (fsData?.message) {
          setErrorMessage(fsData.message);
          setStatus("error");
          return;
        }
      } finally {
        clearTimeout(timeoutId);
      }

      setErrorMessage(
        "The external mail relay (FormSubmit) is currently unresponsive. Please send directly using your email app below."
      );
      setStatus("error");
    } catch {
      setErrorMessage(
        "The external mail relay is temporarily unavailable. Please use the direct email option below."
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-[var(--color-surface)]">
      <div className="section-wrapper">
        <SectionHeading
          tag="// Get In Touch"
          title="Contact"
          highlight="Me"
        />

        <div className="grid md:grid-cols-5 gap-8 mt-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-white text-lg font-semibold mb-2">
                Let&apos;s work together
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                I&apos;m always open to discussing new projects, creative ideas,
                or opportunities to be part of your vision. Feel free to reach
                out!
              </p>
            </div>

            {/* Info cards */}
            <div className="space-y-3">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    href={info.href}
                    className="glass-card p-4 flex items-center gap-4 group cursor-pointer block"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 flex items-center justify-center border border-cyan-500/10 shrink-0">
                      <info.icon size={18} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 uppercase tracking-wider">
                        {info.label}
                      </div>
                      <div className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon width={18} height={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 md:p-8 space-y-5"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs text-gray-500 uppercase tracking-wider block mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400/40 focus:bg-white/5 transition-all duration-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-xs text-gray-500 uppercase tracking-wider block mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400/40 focus:bg-white/5 transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="text-xs text-gray-500 uppercase tracking-wider block mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="What's this about?"
                  className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400/40 focus:bg-white/5 transition-all duration-300"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-xs text-gray-500 uppercase tracking-wider block mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400/40 focus:bg-white/5 transition-all duration-300 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </Button>

              <AnimatePresence mode="wait">
                {status === "submitting" && (
                  <motion.p
                    key="contact-submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-xs text-gray-400 font-light"
                  >
                    Delivering your message, please wait a moment...
                  </motion.p>
                )}

                {status === "success" && (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-blue-500/8 to-emerald-500/10 p-4 flex items-start gap-3.5 shadow-[0_0_25px_rgba(6,182,212,0.08)]"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 border border-cyan-400/30 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={18} className="text-cyan-400" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-tight text-white">
                        Message Sent{" "}
                        <span className="gradient-text">Successfully!</span>
                      </h4>
                      <p className="text-xs md:text-[13px] text-gray-300 leading-relaxed font-light">
                        Thank you for reaching out — I&apos;ve received your
                        message and will get back to you soon.
                      </p>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    key="contact-error"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    role="alert"
                    className="rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        size={18}
                        className="text-rose-400 shrink-0 mt-0.5"
                      />
                      <div className="space-y-1">
                        <h4 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white">
                          Delivery Unavailable
                        </h4>
                        <p className="text-xs text-gray-300 leading-relaxed font-light">
                          {errorMessage}
                        </p>
                      </div>
                    </div>
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300 hover:bg-cyan-400/20 transition-colors"
                      >
                        <Mail size={14} />
                        Open in Email App
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
