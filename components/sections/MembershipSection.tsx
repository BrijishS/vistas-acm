"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CreativeReveal,
  FadeUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/Animated";
import { motionDurations, motionEase } from "@/components/ui/motionTokens";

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function MembershipSection() {
  const prefersReducedMotion = useReducedMotion() === true;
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
    if (!EMAIL_PATTERN.test(form.email)) e.email = "Enter a valid email.";
    if (!form.department) e.department = "Select your department.";
    if (!form.year) e.year = "Select your year.";
    return e;
  };

  const clearErrorWhenValid = (
    field: "name" | "email" | "department" | "year",
    value: string,
  ) => {
    const isValid =
      field === "name"
        ? Boolean(value.trim())
        : field === "email"
          ? EMAIL_PATTERN.test(value)
          : Boolean(value);
    if (!isValid) return;

    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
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
      const firstInvalidField = (
        ["name", "email", "department", "year"] as const
      ).find((field) => errs[field]);
      if (firstInvalidField) {
        document.getElementById(`membership-${firstInvalidField}`)?.focus();
      }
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
    <section id="membership" className="section-deep-blend--top relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeUp className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-[#7DD3FC] uppercase tracking-[0.35em]">08 / Membership</span>
        </FadeUp>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <CreativeReveal variant="editorial" delay={0.04}>
              <h2 className="mb-6 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-white">
                Find your place<br /><span className="text-[#28B8FF]">in the chapter.</span>
              </h2>
            </CreativeReveal>
            <FadeUp delay={0.2}>
              <p className="mb-10 max-w-xl font-body text-lg leading-relaxed text-[#D5DEEA]">
                Join our community of builders, researchers and innovators. Gain access to workshops,
                hackathons, industry events and a network of like-minded technologists.
              </p>
            </FadeUp>

            <CreativeReveal variant="archive" delay={0.08}>
              <StaggerGroup className="max-w-xl border-t border-white/[0.12]">
                {[
                  { mark: "01", text: "Exclusive technical workshops and sessions" },
                  { mark: "02", text: "Industry mentorship and networking opportunities" },
                  { mark: "03", text: "Access to national and international ACM events" },
                  { mark: "04", text: "Collaborative projects and research exposure" },
                ].map((b) => (
                  <StaggerItem key={b.mark}>
                    <div className="flex items-center gap-4 border-b border-white/[0.1] py-4">
                      <div aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[9px] font-medium text-[#7DD3FC]">
                        {b.mark}
                      </div>
                      <span className="font-body text-sm leading-relaxed text-[#D5DEEA]">{b.text}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </CreativeReveal>
          </div>

          <CreativeReveal variant="panel" delay={0.06}>
            <div className="rounded-2xl border border-white/[0.12] bg-[#080B12]/75 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8 lg:p-9">
              <AnimatePresence mode="wait">
                {state === "success" ? (
                  <motion.div
                    key="success"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.98, y: 6 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionDurations.tab,
                      ease: motionEase,
                    }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[rgba(20,125,204,0.1)] border border-[rgba(20,125,204,0.3)] flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-[#147DCC]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-xl mb-3">Registration Received!</h3>
                    <p className="font-body text-[#D5DEEA] text-sm leading-relaxed mb-8">
                      Thank you for your interest in VISTAS ACM. The chapter team can review your registration in the admin dashboard.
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
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionDurations.tab,
                      ease: motionEase,
                    }}
                    className="space-y-5"
                    aria-busy={state === "sending"}
                    noValidate
                  >
                    <div className="mb-6 border-b border-white/[0.1] pb-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7DD3FC]">Membership / application</p>
                      <h3 className="font-heading font-semibold text-white text-lg mb-1">Register your interest</h3>
                      <p className="font-mono text-[9px] text-[#AEBBCD] uppercase tracking-[0.12em]">Free to join · Open to all VISTAS students</p>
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
                        <label htmlFor="membership-name" className="block font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">Full Name</label>
                        <input
                          id="membership-name"
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => {
                            setForm((f) => ({ ...f, name: e.target.value }));
                            clearErrorWhenValid("name", e.target.value);
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "membership-name-error" : undefined}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm placeholder:text-[#8897AA] focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors"
                        />
                        {errors.name && <p id="membership-name-error" role="alert" aria-live="polite" className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="membership-email" className="block font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">Email</label>
                        <input
                          id="membership-email"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) => {
                            setForm((f) => ({ ...f, email: e.target.value }));
                            clearErrorWhenValid("email", e.target.value);
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "membership-email-error" : undefined}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm placeholder:text-[#8897AA] focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors"
                        />
                        {errors.email && <p id="membership-email-error" role="alert" aria-live="polite" className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Department + Year row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="membership-department" className="block font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">Department</label>
                        <select
                          id="membership-department"
                          value={form.department}
                          onChange={(e) => {
                            setForm((f) => ({
                              ...f,
                              department: e.target.value,
                            }));
                            clearErrorWhenValid("department", e.target.value);
                          }}
                          aria-invalid={Boolean(errors.department)}
                          aria-describedby={errors.department ? "membership-department-error" : undefined}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors appearance-none"
                        >
                          <option value="" className="bg-[#080B12]">Select department</option>
                          {DEPARTMENTS.map((d) => (
                            <option key={d} value={d} className="bg-[#080B12]">{d}</option>
                          ))}
                        </select>
                        {errors.department && <p id="membership-department-error" role="alert" aria-live="polite" className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.department}</p>}
                      </div>
                      <div>
                        <label htmlFor="membership-year" className="block font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-2">Year</label>
                        <select
                          id="membership-year"
                          value={form.year}
                          onChange={(e) => {
                            setForm((f) => ({ ...f, year: e.target.value }));
                            clearErrorWhenValid("year", e.target.value);
                          }}
                          aria-invalid={Boolean(errors.year)}
                          aria-describedby={errors.year ? "membership-year-error" : undefined}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(20,125,204,0.15)] text-white font-body text-sm focus:outline-none focus:border-[rgba(20,125,204,0.5)] transition-colors appearance-none"
                        >
                          <option value="" className="bg-[#080B12]">Select year</option>
                          {YEARS.map((y) => (
                            <option key={y} value={y} className="bg-[#080B12]">{y}</option>
                          ))}
                        </select>
                        {errors.year && <p id="membership-year-error" role="alert" aria-live="polite" className="mt-1.5 text-red-400 font-mono text-[10px]">{errors.year}</p>}
                      </div>
                    </div>

                    {/* Areas of interest */}
                    <div>
                      <label className="block font-mono text-[10px] text-[#AEBBCD] uppercase tracking-widest mb-3">
                        Areas of Interest <span className="text-[#8897AA]">(optional)</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {INTERESTS.map((interest) => {
                          const active = form.interests.includes(interest.id);
                          return (
                            <button
                              key={interest.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleInterest(interest.id)}
                              className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase tracking-wider border transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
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
                      className="w-full min-h-12 rounded-xl bg-[#28B8FF] px-5 py-3 font-heading text-sm font-semibold tracking-wide text-[#07111F] transition-colors duration-200 hover:bg-[#7DD3FC] disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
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
          </CreativeReveal>
        </div>
      </div>
    </section>
  );
}
