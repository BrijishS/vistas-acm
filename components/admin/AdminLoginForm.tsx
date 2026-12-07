"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

interface LoginResponse {
  error?: string;
}

export default function AdminLoginForm() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");

    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const result = await response.json() as LoginResponse;
        setErrorMessage(result.error ?? "Unable to sign in. Please try again.");
        return;
      }

      router.refresh();
    } catch (error) {
      if (error instanceof TypeError) {
        setErrorMessage("Unable to reach the server. Please try again.");
        return;
      }
      throw error;
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-11rem)] items-center justify-center overflow-hidden px-6 py-12 sm:py-16">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.75fr)] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#7DD3FC]">
            VISTAS ACM / Administration
          </p>
          <h2 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
            The chapter&apos;s work,
            <span className="block text-[#28B8FF]">well looked after.</span>
          </h2>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-[#D5DEEA]">
            A restricted workspace for maintaining VISTAS ACM&apos;s public records and membership requests.
          </p>
          <div className="mt-10 border-t border-white/[0.12] pt-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEBBCD]">
              Access / authenticated administrators only
            </p>
            <div className="mt-4 flex items-center gap-3">
              <Image
                src="/images/vistas-acm-blue-logo-transparent.png"
                alt="VISTAS ACM Student Chapter"
                width={442}
                height={374}
                sizes="38px"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-heading text-sm font-semibold text-white">VISTAS ACM</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#AEBBCD]">Student Chapter · Chennai</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.04, ease: "easeOut" }}
          className="w-full rounded-2xl border border-white/[0.12] bg-[#0B1422] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.28)] sm:p-8"
          aria-labelledby="admin-login-title"
        >
          <div className="mb-7">
            <h1 id="admin-login-title" className="font-heading text-xl font-semibold text-white">Admin sign in</h1>
            <p className="mt-2 font-body text-sm leading-relaxed text-[#B7C7DA]">
              Sign in with the password configured on the server.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-password" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[#D5DEEA]">
                Admin password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                minLength={12}
                maxLength={1024}
                className="min-h-12 w-full rounded-lg border border-white/[0.14] bg-[#080B12] px-4 py-3 font-body text-sm text-white outline-none transition-colors placeholder:text-[#8897AA] focus:border-[#28B8FF]/70"
                placeholder="Enter your admin password"
              />
            </div>
            {errorMessage && (
              <p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/5 px-4 py-3 font-mono text-[10px] leading-relaxed text-red-200">
                {errorMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="min-h-12 w-full rounded-lg bg-[#28B8FF] px-5 py-3 font-heading text-sm font-semibold text-[#080B12] transition-colors hover:bg-[#7DD3FC] disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Verifying…" : "Access dashboard"}
            </button>
          </form>

          <p className="mt-6 border-t border-white/[0.1] pt-5 font-mono text-[9px] leading-relaxed text-[#AEBBCD]">
            To enable access, set <code className="text-[#7DD3FC]">ADMIN_PASSWORD</code> (12+ characters) and{" "}
            <code className="text-[#7DD3FC]">ADMIN_SESSION_SECRET</code> (32+ characters) in the server environment.
          </p>
        </motion.section>
      </div>
    </div>
  );
}
