"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LAUNCH_DATE = new Date("2026-09-15T00:00:00Z");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = Math.max(0, LAUNCH_DATE.getTime() - now.getTime());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface BlockProps {
  value: number;
  label: string;
  delay: number;
}

function CountdownBlock({ value, label, delay }: BlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="countdown-block flex flex-col items-center justify-center w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-36"
    >
      <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tabular-nums leading-none">
        {pad(value)}
      </span>
      <span className="text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase mt-2"
        style={{ color: "var(--text-secondary)" }}>
        {label}
      </span>
    </motion.div>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!timeLeft) return null;

  const units: { value: number; label: string }[] = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
      {units.map(({ value, label }, i) => (
        <CountdownBlock key={label} value={value} label={label} delay={0.1 * i} />
      ))}
    </div>
  );
}
