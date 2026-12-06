"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/Animated";

type FormState = "idle" | "sending" | "success" | "error";

const DEPARTMENTS = [
  "Computer Science Engineering",
  "Information Technology",
  "Electronics & Communication Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Biotechnology",
  "Other",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const INTERESTS = [
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "web-dev", label: "Web Development" },
  { id: "data-science", label: "Data Science" },
  { id: "cloud", label: "Cloud Computing" },
  { id: "emerging", label: "Emerging Technologies" },
];

export default function MembershipSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
    interests: [] as string[],
  });
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Enter a valid email.";
    if (!form.department) e.department = "Select your department.";
    if (!form.year) e.year = "Select your year.";
    return e;
  };

  const toggleInterest = (id: string) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(id)
        ? f.interests.filter((x) => x !== id)
        : [...f.interests, id],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("sending");
    try {
      const response = await fetch("/api/membership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setState("error");
        return;
      }
      if (payload?.received) {
        setState("success");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  const reset = () => {
    setForm({ name: "", email: "", department: "", year: "", interests: [] });
    setState("idle");
  };

  return (
    <section id="membership" className="py-28 sm:py-36 bg-[#080B12] relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#147DCC] uppercase tracking-[0.5em]">08 / Membership</span>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: headline */}
          <div>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6">
                Be a part of<br /><span className="gradient-neon">VISTAS ACM.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-[#D5DEEA] text-lg leading-relaxed mb-10">
                Join our community of builders, researchers and innovators. Gain access to workshops,
                hackathons, industry events and a network of like-minded technologists.
              </p>
            </FadeUp>

            {/* Benefits */}
            <FadeUp delay={0.3}>
              <div className="space-y-3">
                {[
                  { mark: "01", text: "Exclusive technical workshops and sessions" },
                  { mark: "02", text: "Industry mentorship and networking opportunities" },
                  { mark: "03", text: "Access to national and international ACM events" },
                  { mark: "04", text: "Collaborative projects and research exposure" },
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div aria-hidden="true" className="w-8 h-8 rounded-lg bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.2)] flex items-center justify-center font-mono text-[9px] font-medium text-[#7DD3FC] flex-shrink-0">
                      {b.mark}
                    </div>
                    <span className="font-body text-[#D5DEEA] text-sm">{b.text}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: form */}
          <FadeUp delay={0.2}>
            <div className="glass-card rounded-2xl p-8">
              <AnimatePresence mode="wait">
                {state === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.3)] flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-[#147DCC]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-xl mb-3">Registration Received!</h3>
                    <p className="font-body text-[#D5DEEA] text-sm leading-relaxed mb-8">
                      Thank you for your interest in VISTAS ACM. We&apos;ll reach out to you at your registered email shortly.
                    </p>
                    <button
                      onClick={reset}
                      className="font-mono text-xs text-[#147DCC] hover:text-white transition-colors uppercase tracking-widest"
                    >
                      Submit another →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="mb-6">
                      <h3 className="font-heading font-semibold text-white text-lg mb-1">Register your interest</h3>
                      <p className="font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest">Free to join · Open to all VISTAS students</p>
                    </div>
                    {state === "error" && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 font-body text-sm text-red-200"
                      >
                        Registration could not be submitted. Supabase may not be configured or the service is temporarily unavailable.
                      </div>
                    )}

                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-2">Full Name</label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm placeholder:text-[#8897AA] focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors"
                        />
                        {errors.name && <p className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-2">Email</label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm placeholder:text-[#8897AA] focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors"
                        />
                        {errors.email && <p className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Department + Year row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-2">Department</label>
                        <select
                          value={form.department}
                          onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors appearance-none"
                        >
                          <option value="" className="bg-[#080B12]">Select department</option>
                          {DEPARTMENTS.map((d) => (
                            <option key={d} value={d} className="bg-[#080B12]">{d}</option>
                          ))}
                        </select>
                        {errors.department && <p className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.department}</p>}
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-2">Year</label>
                        <select
                          value={form.year}
                          onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors appearance-none"
                        >
                          <option value="" className="bg-[#080B12]">Select year</option>
                          {YEARS.map((y) => (
                            <option key={y} value={y} className="bg-[#080B12]">{y}</option>
                          ))}
                        </select>
                        {errors.year && <p className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.year}</p>}
                      </div>
                    </div>

                    {/* Areas of interest */}
                    <div>
                      <label className="block font-mono text-[10px] text-[#9B90A7] uppercase tracking-widest mb-3">
                        Areas of Interest <span className="text-[#8897AA]">(optional)</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {INTERESTS.map((interest) => {
                          const active = form.interests.includes(interest.id);
                          return (
                            <button
                              key={interest.id}
                              type="button"
                              onClick={() => toggleInterest(interest.id)}
                              className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase tracking-wider border transition-all duration-200 ${
                                active
                                  ? "bg-[rgba(20,125,204,0.12)] border-[rgba(20,125,204,0.5)] text-[#147DCC]"
                                  : "bg-transparent border-[rgba(20,125,204,0.15)] text-[#9B90A7] hover:border-[rgba(20,125,204,0.3)] hover:text-[#D5DEEA]"
                              }`}
                            >
                              {interest.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="w-full py-4 rounded-xl bg-[#147DCC] text-[#080B12] font-heading font-semibold text-sm tracking-wide hover:bg-white transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
                    >
                      {state === "sending" ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Submitting...
                        </>
                      ) : (
                        "Register Now →"
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
