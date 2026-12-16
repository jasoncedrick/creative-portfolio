"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type AnimatedCounterProps = {
  value: string;
  durationMs?: number;
  once?: boolean;
};

function parse(value: string) {
  const match = value.match(/^([^\d.-]*)([\d,.]+)(.*)$/);
  if (!match) return { prefix: "", number: NaN, suffix: value, decimals: 0 };
  const prefix = match[1] ?? "";
  const raw = match[2].replace(/,/g, "");
  const number = parseFloat(raw);
  const suffix = match[3] ?? "";
  const decimals = (raw.split(".")[1] ?? "").length;
  return { prefix, number, suffix, decimals };
}

function format(n: number, decimals: number, includeCommas: boolean) {
  const fixed = n.toFixed(decimals);
  if (!includeCommas) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decPart ? `${withCommas}.${decPart}` : withCommas;
}

export function AnimatedCounter({ value, durationMs = 750, once = true }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.1 });
  const reduced = useReducedMotion();

  const { prefix, number, suffix, decimals } = parse(value);
  const includeCommas = value.includes(",");

  const hasAnimated = useRef(false);
  const rafRef = useRef(0);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!Number.isFinite(number)) {
      setDisplay(value);
      return;
    }
    if (reduced) {
      setDisplay(`${prefix}${format(number, decimals, includeCommas)}${suffix}`);
      return;
    }
    if (!inView || hasAnimated.current) return;

    hasAnimated.current = true;
    const start = performance.now();
    cancelAnimationFrame(rafRef.current);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = number * eased;
      setDisplay(`${prefix}${format(cur, decimals, includeCommas)}${suffix}`);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, reduced, number, prefix, suffix, decimals, includeCommas, durationMs, value]);

  return (
    <span ref={ref} className="tabular">
      {display}
    </span>
  );
}
