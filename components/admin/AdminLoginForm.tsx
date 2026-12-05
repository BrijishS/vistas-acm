"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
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
    <div className="relative flex min-h-[calc(100vh-7rem)] items-center justify-center overflow-hidden bg-[#070610] px-5 py-20">
      <div className="pointer-events-none absolute inset-0 ambient-bg opacity-80" aria-hidden />
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card relative z-10 w-full max-w-md rounded-3xl p-7 sm:p-9"
        aria-labelledby="admin-login-title"
      >
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(155,92,255,0.42)] bg-[rgba(155,92,255,0.1)] font-mono text-sm text-[#C4A3FF]">
            ACM
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#A69AB5]">VISTAS ACM</p>
            <h1 id="admin-login-title" className="font-heading text-lg font-semibold text-white">Admin sign in</h1>
          </div>
        </div>

        <p className="mb-7 font-body text-sm leading-relaxed text-[#C5BFD0]">
          This area is restricted. Sign in with the password configured on the server.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-password" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[#C5BFD0]">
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
              className="w-full rounded-xl border border-[rgba(198,190,211,0.18)] bg-[rgba(7,6,16,0.7)] px-4 py-3.5 font-body text-sm text-white outline-none transition-colors placeholder:text-[#81758F] focus:border-[rgba(155,92,255,0.7)]"
              placeholder="Enter your admin password"
            />
          </div>
          {errorMessage && (
            <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 font-mono text-[10px] leading-relaxed text-red-200">
              {errorMessage}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#EA2FFF] px-5 py-3.5 font-heading text-sm font-semibold text-[#070610] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "Verifying…" : "Access dashboard"}
          </button>
        </form>

        <p className="mt-6 border-t border-[rgba(198,190,211,0.1)] pt-5 font-mono text-[9px] leading-relaxed text-[#A69AB5]">
          To enable access, set <code className="text-[#C4A3FF]">ADMIN_PASSWORD</code> (12+ characters) and{" "}
          <code className="text-[#C4A3FF]">ADMIN_SESSION_SECRET</code> (32+ characters) in the server environment.
        </p>
      </motion.section>
    </div>
  );
}
