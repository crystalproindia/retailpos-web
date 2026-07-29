import { BadgePercent, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { freePosPath } from "@/data/free-pos-software";

interface FreePosInlineCtaProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function FreePosInlineCta({
  eyebrow = "RetailPOS Free 365",
  title = "Start with Free POS software for your first 365 days.",
  description = "Explore the Free 365 landing page for a clear view of the signup path, retail workflows and plan-dependent capabilities before you start.",
}: FreePosInlineCtaProps) {
  return (
    <Section tone="paper" className="py-12 sm:py-16">
      <div className="grid gap-8 rounded-xl border border-line bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1fr,auto] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-600">
            <BadgePercent aria-hidden="true" className="h-4 w-4" />
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-display-sm font-semibold text-ink">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">{description}</p>
          <ul className="mt-5 grid gap-2 text-sm text-ink-soft sm:grid-cols-3">
            {["Email verification", "Retail workflow basics", "Plan-aware feature clarity"].map((item) => (
              <li key={item} className="flex gap-2">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ledger-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ButtonLink href={freePosPath} size="lg">
          Explore Free POS
        </ButtonLink>
      </div>
    </Section>
  );
}
