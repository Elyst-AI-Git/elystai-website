type VisualProps = {
  className?: string;
};

export type OutcomeVisualId = "reality" | "habits" | "workflows";

export function AudienceVisual({ kind, className = "" }: VisualProps & { kind: "team" | "department" }) {
  if (kind === "team") {
    return (
      <svg viewBox="0 0 220 120" fill="none" className={`h-auto w-full ${className}`} aria-hidden>
        <rect x="18" y="18" width="184" height="84" rx="18" stroke="currentColor" strokeWidth="4" className="text-fg-3" />
        <rect x="36" y="36" width="38" height="34" rx="9" stroke="currentColor" strokeWidth="5" className="text-fg-3" />
        <rect x="91" y="36" width="38" height="34" rx="9" stroke="currentColor" strokeWidth="5" className="text-fg-3" />
        <rect x="146" y="36" width="38" height="34" rx="9" stroke="currentColor" strokeWidth="5" className="text-fg-3" />
        <path d="M37 86H183" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-green" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" fill="none" className={`h-auto w-full ${className}`} aria-hidden>
      <rect x="18" y="18" width="184" height="84" rx="18" stroke="currentColor" strokeWidth="4" className="text-fg-3" />
      <path d="M38 39H180M38 59H151M38 79H117" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-fg-3" />
      <path d="M38 87H180" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-green" />
    </svg>
  );
}

export function OutcomeVisual({ id, className = "" }: VisualProps & { id: OutcomeVisualId }) {
  if (id === "reality") {
    return (
      <svg viewBox="0 0 220 120" fill="none" className={`h-auto w-full ${className}`} role="img" aria-label="Different pieces of work checked against one real condition">
        <path d="M24 25H118M24 51H174M24 77H142M24 103H94" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-fg-3" />
        <path d="M178 51H196" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-fg-3" />
        <circle cx="184" cy="77" r="14" fill="currentColor" className="text-green" />
      </svg>
    );
  }

  if (id === "habits") {
    return (
      <svg viewBox="0 0 220 120" fill="none" className={`h-auto w-full ${className}`} role="img" aria-label="A useful new habit fitting into the tools already used">
        <rect x="28" y="20" width="164" height="24" rx="12" stroke="currentColor" strokeWidth="7" className="text-fg-3" />
        <rect x="28" y="48" width="122" height="24" rx="12" fill="currentColor" className="text-green" />
        <rect x="28" y="76" width="164" height="24" rx="12" stroke="currentColor" strokeWidth="7" className="text-fg-3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" fill="none" className={`h-auto w-full ${className}`} role="img" aria-label="A role-specific workflow practised end to end">
      <rect x="20" y="28" width="48" height="64" rx="14" stroke="currentColor" strokeWidth="7" className="text-fg-3" />
      <rect x="86" y="28" width="48" height="64" rx="14" stroke="currentColor" strokeWidth="7" className="text-fg-3" />
      <rect x="152" y="28" width="48" height="64" rx="14" stroke="currentColor" strokeWidth="7" className="text-fg-3" />
      <path d="M38 60H182" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="text-green" />
    </svg>
  );
}
