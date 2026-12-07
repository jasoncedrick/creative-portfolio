"use client";

import { briefBudgetError, briefBudgets, briefGoals, isQualifiedBudget } from "@/lib/brief-options";
import { site } from "@/lib/content";
import { packageFromHash, packages } from "@/lib/packages";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const otherServices = [
  { name: "Graphic Design", detail: "Ad graphics, social posts, and campaign visuals." },
  { name: "Website Development", detail: "Responsive websites and landing pages." },
  { name: "Full-stack Development", detail: "Web applications, databases, and API integrations." },
  { name: "Social Media Management", detail: "Content planning, publishing, and channel management." },
];

const projectTypes = [
  "AI UGC",
  "Organic Videos",
  "Motion Graphics",
  ...otherServices.map(service => service.name),
  "Localization & translation",
  "Full creative production",
  "Something else",
];

const engagements = [
  "Project-based",
  "Ongoing retainer",
  "Contract",
  "Freelance / ad-hoc",
  "Part-time",
  "Full-time",
];

const fieldClass =
  "w-full rounded-[10px] border border-[color:var(--color-border-strong)] bg-[color:var(--color-bg)] px-3.5 py-3 text-sm text-[color:var(--color-fg)] placeholder:text-[color:var(--color-fg-dim)] outline-none transition-colors focus:border-[color:var(--color-red)]";

const labelClass =
  "text-meta font-mono uppercase tracking-wider text-[color:var(--color-fg-faint)]";

export function ContactForm({ initialProjectType = "" }: { initialProjectType?: string }) {
  const [projectType, setProjectType] = useState(initialProjectType);
  const serviceField = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [emailDraft, setEmailDraft] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    function selectPackage() {
      const item = packageFromHash(window.location.hash);
      if (!item || !document.getElementById(`brief-${item.slug}`)) return;
      setProjectType(item.name);
      setStatus(current => current === "success" ? "idle" : current);
    }

    selectPackage();
    window.addEventListener("hashchange", selectPackage);
    return () => window.removeEventListener("hashchange", selectPackage);
  }, []);

  function chooseProjectType(value: string) {
    setProjectType(value);
    if (packageFromHash(window.location.hash)) window.history.replaceState(null, "", "#contact");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Client-side guard so people get an answer without a round-trip.
    setEmailDraft("");
    if (!data.name || !data.email || !data.message) {
      setStatus("error");
      setError("Add your name, email, and a short message so I can reply.");
      return;
    }

    if (!isQualifiedBudget(String(data.budget ?? ""))) {
      setStatus("error");
      setError(briefBudgetError);
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something broke on the way out.");
      }

      setStatus("success");
      form.reset();
      setProjectType(packageFromHash(window.location.hash)?.name ?? initialProjectType);
    } catch (err) {
      const details = [data.projectType, data.goal, data.engagement, data.budget].filter(Boolean).join(" · ");
      const body = [data.message, details, data.name, data.email].filter(Boolean).join("\n\n");
      setEmailDraft(`mailto:${site.email}?subject=Project%20brief&body=${encodeURIComponent(body)}`);
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "The message didn't send. Email me directly and it'll reach me.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 flex flex-col items-start gap-3">
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--color-red-dim)] text-[color:var(--color-red)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="text-[20px] font-display font-semibold tracking-tight">Message sent.</h3>
        <p className="text-copy text-[color:var(--color-fg-muted)] max-w-[42ch]">
          I&apos;ll reply within 24 hours, every business day. Check your spam folder if you don&apos;t
          hear back — sometimes the first email lands there.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-mono text-[color:var(--color-fg-faint)] hover:text-[color:var(--color-fg)] transition-colors"
        >
          Send another →
        </button>
      </div>
    );
  }

  return (
    <div>
    <form onSubmit={handleSubmit} noValidate className="card p-6 md:p-7 flex flex-col gap-5">
      {/* Honeypot — hidden from humans, catches bots. Named so autofill ignores it. */}
      <div aria-hidden className="absolute w-px h-px overflow-hidden -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cf-type" className={labelClass}>What you need</label>
          <select id="cf-type" name="projectType" ref={serviceField} value={projectType} onChange={event => chooseProjectType(event.target.value)} className={`${fieldClass} appearance-none`}>
            <option value="" disabled>Select one</option>
            <optgroup label="Creative packages">
              {packages.map(item => <option key={item.slug} value={item.name}>{item.name}</option>)}
            </optgroup>
            {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-name" className={labelClass}>Name</label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-email" className={labelClass}>Email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="cf-message" className={labelClass}>The brief</label>
        <textarea id="cf-message" name="message" required rows={5} placeholder="What are you building, and what do you need from me?" className={`${fieldClass} resize-y min-h-[120px]`} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-goal" className={labelClass}>What are you working toward?</label>
          <select id="cf-goal" name="goal" defaultValue="" className={fieldClass}>
            <option value="">Select a goal (optional)</option>
            {briefGoals.map(goal => <option key={goal} value={goal}>{goal}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-budget" className={labelClass}>Project budget (USD)</label>
          <select id="cf-budget" name="budget" defaultValue="" required aria-describedby="cf-budget-help" className={fieldClass}>
            <option value="" disabled>Select a range</option>
            {briefBudgets.map(budget => <option key={budget} value={budget}>{budget}</option>)}
          </select>
          <p id="cf-budget-help" className="text-xs text-[color:var(--color-fg-muted)]">Minimum project budget is $1,500 USD.</p>
        </div>
      </div>

      <details>
        <summary className="cursor-pointer text-sm font-semibold">Add engagement type (optional)</summary>
        <div className="mt-4 flex flex-col gap-2">
          <label htmlFor="cf-engagement" className={labelClass}>Engagement</label>
          <select id="cf-engagement" name="engagement" defaultValue="" className={fieldClass}>
            <option value="">Select an engagement</option>
            {engagements.map(engagement => <option key={engagement} value={engagement}>{engagement}</option>)}
          </select>
        </div>
      </details>

      {status === "error" && (
        <p role="alert" className="text-sm text-[color:var(--color-red)] font-mono">{error}</p>
      )}

      {status === "error" && emailDraft && <a className="underline" href={emailDraft}>Open this brief in email ↗</a>}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button type="submit" disabled={status === "submitting"} className="btn-primary text-copy px-6 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <p className="text-meta font-mono text-[color:var(--color-fg-dim)]">Reply within 24h · every business day</p>
      </div>
    </form>
    <details className="mt-6 border-t border-[color:var(--color-border-strong)] pt-4">
      <summary className="cursor-pointer text-xl font-semibold">Other services</summary>
      <div className="mt-3 grid sm:grid-cols-2 gap-3">
        {otherServices.map(service => <button key={service.name} type="button" className="card p-4 text-left" onClick={() => {
          chooseProjectType(service.name);
          serviceField.current?.focus({ preventScroll: true });
          serviceField.current?.scrollIntoView({ block: "center" });
        }}>
          <strong>{service.name} ↗</strong>
          <span className="block mt-1 text-sm text-[color:var(--color-fg-muted)]">{service.detail}</span>
        </button>)}
      </div>
    </details>
    </div>
  );
}
