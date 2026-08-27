"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Status = "idle" | "loading" | "success" | "error";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  const isValidEmail = (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      inputRef.current?.focus();
      return;
    }
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    setEmail("");
  }

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-xl px-6 py-5 flex items-center gap-4"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/20 text-green-400 text-xl shrink-0">
              ✓
            </span>
            <div>
              <p className="font-semibold text-white text-sm">You&apos;re on the list!</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
                We&apos;ll notify you the moment the new site goes live.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="flex-1 flex flex-col gap-1">
              <input
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your work email"
                className={`w-full px-4 py-3 rounded-xl text-sm bg-white/5 border transition-all duration-200 outline-none text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 ${
                  status === "error"
                    ? "border-red-500/60 focus:border-red-500"
                    : "border-white/10 focus:border-blue-500/60"
                }`}
                disabled={status === "loading"}
              />
              <AnimatePresence>
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-red-400 px-1"
                  >
                    Please enter a valid email address.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="relative px-6 py-3 rounded-xl font-semibold text-sm text-white overflow-hidden transition-all duration-200 whitespace-nowrap disabled:opacity-70 cursor-pointer"
              style={{
                background:
                  "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                boxShadow: "0 0 20px rgba(59,130,246,0.35)",
              }}
            >
              <span
                className={`transition-opacity duration-200 ${status === "loading" ? "opacity-0" : "opacity-100"}`}
              >
                Notify Me
              </span>
              {status === "loading" && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="animate-spin w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                </span>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
