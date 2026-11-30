"use client";

import { useState, FormEvent } from "react";
import NeuralBg from "@/components/ui/NeuralBg";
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
    <div className="bg-[#020817] text-[#f2f7ff] min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <NeuralBg opacity={0.3} />
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" aria-hidden />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeUp><p className="font-mono text-[10px] text-[#19a8ff] uppercase tracking-[0.5em] mb-6">VISTAS ACM / Connect</p></FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight text-white mb-6">
              Find your<br /><span className="gradient-blue">way in.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-body text-xl text-[#9aacc4] max-w-2xl leading-relaxed">
              Have a question, an event idea, or a project to share? Reach out to the chapter team.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 bg-[#020817]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: contact info */}
          <div>
            <FadeUp>
              <div className="mb-10">
                <h2 className="font-heading font-semibold text-3xl text-white mb-3">Let&apos;s make something.</h2>
                <p className="font-body text-[#9aacc4] leading-relaxed">Tell us what you&apos;re curious about and how you&apos;d like to take part.</p>
              </div>
            </FadeUp>

            <div className="flex flex-col gap-4">
              {[
                { label: "Faculty Email", value: "nudayakumar.se@vistas.ac.in", href: "mailto:nudayakumar.se@vistas.ac.in", note: "Faculty coordinator contact" },
                { label: "Chapter Email", value: "To be confirmed", href: undefined, note: "Official chapter email coming soon" },
                { label: "Instagram", value: "@vistas_acm", href: "https://www.instagram.com/vistas_acm/", note: "Follow us for updates" },
                { label: "Location", value: "To be confirmed", href: undefined, note: "Campus location details coming soon" },
              ].map((item, i) => (
                <FadeUp key={item.label} delay={i * 0.1}>
                  <div className="glass-card rounded-xl p-5">
                    <p className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-heading font-medium text-[#19a8ff] hover:text-white transition-colors text-sm">
                        {item.value} ↗
                      </a>
                    ) : (
                      <p className="font-body text-sm text-[#9aacc4]">{item.value}</p>
                    )}
                    <p className="font-mono text-[9px] text-[#6b8aaa] mt-1">{item.note}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <FadeUp delay={0.2}>
            {formState === "success" ? (
              <div className="glass-card rounded-2xl p-10 text-center">
                <div className="w-14 h-14 mx-auto mb-6 rounded-xl border border-[rgba(25,168,255,0.4)] flex items-center justify-center">
                  <span className="text-[#19a8ff] text-2xl">✓</span>
                </div>
                <h3 className="font-heading font-semibold text-2xl text-white mb-3">Message received.</h3>
                <p className="font-body text-[#9aacc4] text-sm leading-relaxed">
                  Thank you for reaching out to VISTAS ACM. We&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => { setFormState("idle"); setForm({ name: "", email: "", branchYear: "", interest: "", message: "" }); }}
                  className="mt-6 font-mono text-xs text-[#19a8ff] hover:text-white transition-colors uppercase tracking-widest"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 flex flex-col gap-5">
                {[
                  { key: "name", label: "Name", type: "text", placeholder: "Your full name", required: true },
                  { key: "email", label: "College Email", type: "email", placeholder: "you@college.edu", required: true },
                  { key: "branchYear", label: "Branch & Year", type: "text", placeholder: "CSE, 2nd year", required: false },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest block mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                      className="w-full bg-[rgba(25,168,255,0.03)] border border-[rgba(150,200,255,0.12)] rounded-xl px-4 py-3 font-body text-sm text-[#f2f7ff] placeholder-[#6b8aaa] focus:outline-none focus:border-[rgba(25,168,255,0.5)] transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest block mb-2">Interested In</label>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm((f) => ({ ...f, interest: e.target.value }))}
                    className="w-full bg-[rgba(6,22,43,0.9)] border border-[rgba(150,200,255,0.12)] rounded-xl px-4 py-3 font-body text-sm text-[#f2f7ff] focus:outline-none focus:border-[rgba(25,168,255,0.5)] transition-colors appearance-none"
                  >
                    <option value="" className="bg-[#040d1e]">Select a domain...</option>
                    {interests.map((i) => (
                      <option key={i} value={i} className="bg-[#040d1e]">{i}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest block mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you're interested in..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full bg-[rgba(25,168,255,0.03)] border border-[rgba(150,200,255,0.12)] rounded-xl px-4 py-3 font-body text-sm text-[#f2f7ff] placeholder-[#6b8aaa] focus:outline-none focus:border-[rgba(25,168,255,0.5)] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="mt-2 px-6 py-3.5 rounded-xl bg-[#19a8ff] hover:bg-[#087bff] text-[#020817] font-heading font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(25,168,255,0.4)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formState === "sending" ? (
                    <><div className="w-3.5 h-3.5 border-2 border-[#020817]/30 border-t-[#020817] rounded-full animate-spin" /> Sending...</>
                  ) : "Join the chapter ↗"}
                </button>
              </form>
            )}
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
