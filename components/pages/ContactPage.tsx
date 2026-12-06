"use client";

import { useState, FormEvent } from "react";
import { FadeUp } from "@/components/ui/Animated";

const interests = [
  "AI & Machine Learning",
  "Web & App Development",
  "Cybersecurity",
  "Data & Cloud",
  "Emerging Tech",
];

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", branchYear: "", interest: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    // Simulate submission — connect to Supabase/API in future
    await new Promise((r) => setTimeout(r, 1200));
    setFormState("success");
  };

  return (
    <div className="bg-[#080B12] text-[#F8F7FF] min-h-screen">
      <section className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Connect</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Find your<br /><span className="gradient-neon">way in.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#D5DEEA] max-w-2xl leading-relaxed">
              Have a question, an event idea, or a project to share? Reach out to the chapter team.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#080B12]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
          {/* Left: contact info */}
          <div className="lg:pt-2">
            <FadeUp>
              <div className="mb-8">
                <p className="font-mono text-[9px] text-[#7DD3FC] uppercase tracking-[0.2em] mb-3">Contact the chapter</p>
                <h2 className="font-display font-semibold text-3xl sm:text-4xl text-white mb-3">Let&apos;s make something.</h2>
                <p className="font-body text-[#D8D2DF] leading-relaxed max-w-lg">Tell us what you&apos;re curious about and how you&apos;d like to take part.</p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Faculty Email", value: "nudayakumar.se@vistas.ac.in", href: "mailto:nudayakumar.se@vistas.ac.in", note: "Faculty coordinator contact" },
                { label: "Chapter Email", value: "To be confirmed", href: undefined, note: "Official chapter email coming soon" },
                { label: "Instagram", value: "@vistas_acm", href: "https://www.instagram.com/vistas_acm/", note: "Follow us for updates" },
                { label: "Location", value: "To be confirmed", href: undefined, note: "Campus location details coming soon" },
              ].map((item, i) => (
                <FadeUp key={item.label} delay={i * 0.1}>
                  <div className="glass-card rounded-xl p-5 h-full min-h-[138px] flex flex-col">
                    <p className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-widest mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-heading font-medium text-[#7DD3FC] hover:text-white transition-colors text-sm break-words">
                        {item.value} ↗
                      </a>
                    ) : (
                      <p className="font-body text-sm text-[#D8D2DF]">{item.value}</p>
                    )}
                    <p className="font-mono text-[9px] text-[#B7C7DA] mt-auto pt-3 leading-relaxed">{item.note}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <FadeUp delay={0.2}>
            {formState === "success" ? (
              <div role="status" className="contact-success-card glass-card rounded-2xl p-8 sm:p-10 text-center">
                <div className="w-14 h-14 mx-auto mb-6 rounded-xl border border-[rgba(20,125,204,0.4)] flex items-center justify-center">
                  <span className="text-[#147DCC] text-2xl">✓</span>
                </div>
                <h3 className="font-heading font-semibold text-2xl text-white mb-3">Message received.</h3>
                <p className="font-body text-[#D5DEEA] text-sm leading-relaxed">
                  Thank you for reaching out to VISTAS ACM. We&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => { setFormState("idle"); setForm({ name: "", email: "", branchYear: "", interest: "", message: "" }); }}
                  className="mt-6 font-mono text-xs text-[#147DCC] hover:text-white transition-colors uppercase tracking-widest"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 sm:p-8 lg:p-9 flex flex-col gap-5">
                {[
                  { key: "name", label: "Name", type: "text", placeholder: "Your full name", required: true },
                  { key: "email", label: "College Email", type: "email", placeholder: "you@college.edu", required: true },
                  { key: "branchYear", label: "Branch & Year", type: "text", placeholder: "CSE, 2nd year", required: false },
                ].map((field, index) => (
                  <FadeUp key={field.key} delay={index * 0.045} className="w-full">
                    <div>
                      <label htmlFor={`contact-${field.key}`} className="font-mono text-[9px] text-[#D5DEEA] uppercase tracking-widest block mb-2">{field.label}</label>
                      <input
                        id={`contact-${field.key}`}
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                        className="w-full min-h-12 bg-[#101B2B] border border-[rgba(200,197,213,0.16)] rounded-xl px-4 py-3 font-body text-sm text-[#F8F7FF] placeholder-[#B7C7DA] focus:outline-none focus:border-[rgba(20,125,204,0.7)] focus:bg-[#13243A] transition-colors"
                      />
                    </div>
                  </FadeUp>
                ))}

                <FadeUp delay={0.14} className="w-full">
                  <div>
                    <label htmlFor="contact-interest" className="font-mono text-[9px] text-[#D5DEEA] uppercase tracking-widest block mb-2">Interested In</label>
                    <select
                      id="contact-interest"
                      value={form.interest}
                      onChange={(e) => setForm((f) => ({ ...f, interest: e.target.value }))}
                      className="w-full min-h-12 bg-[#101B2B] border border-[rgba(200,197,213,0.16)] rounded-xl px-4 py-3 font-body text-sm text-[#F8F7FF] focus:outline-none focus:border-[rgba(20,125,204,0.7)] focus:bg-[#13243A] transition-colors appearance-none"
                    >
                      <option value="" className="bg-[#101B2B]">Select a domain...</option>
                      {interests.map((i) => (
                        <option key={i} value={i} className="bg-[#101B2B]">{i}</option>
                      ))}
                    </select>
                  </div>
                </FadeUp>

                <FadeUp delay={0.18} className="w-full">
                  <div>
                    <label htmlFor="contact-message" className="font-mono text-[9px] text-[#D5DEEA] uppercase tracking-widest block mb-2">Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={2000}
                      placeholder="Tell us what you're interested in..."
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full bg-[#101B2B] border border-[rgba(200,197,213,0.16)] rounded-xl px-4 py-3 font-body text-sm text-[#F8F7FF] placeholder-[#B7C7DA] focus:outline-none focus:border-[rgba(20,125,204,0.7)] focus:bg-[#13243A] transition-colors resize-y min-h-32"
                    />
                  </div>
                </FadeUp>

                <FadeUp delay={0.22} className="w-full">
                  <button
                    type="submit"
                    disabled={formState === "sending"}
                    className="mt-2 px-6 py-3.5 rounded-xl bg-[#147DCC] hover:bg-[#28B8FF] text-[#080B12] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,125,204,0.4)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formState === "sending" ? (
                      <><div className="w-3.5 h-3.5 border-2 border-[#080B12]/30 border-t-[#080B12] rounded-full animate-spin" /> Sending...</>
                    ) : "Join the chapter ↗"}
                  </button>
                </FadeUp>
              </form>
            )}
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
