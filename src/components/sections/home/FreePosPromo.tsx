import Link from "next/link";
import { BadgePercent, Check, ReceiptText } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { freePosPath } from "@/data/free-pos-software";

const highlights = [
  "Free RetailPOS entry plan for 365 days",
  "Email-verified signup through the RetailPOS app",
  "Billing, products, inventory and customer workflow foundations",
];

export function FreePosPromo() {
  return (
    <section className="border-b border-line bg-ink text-white" aria-labelledby="free-pos-home-promo">
      <Container className="grid gap-8 py-12 sm:py-14 lg:grid-cols-[1fr,0.72fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100">
            <BadgePercent aria-hidden="true" className="h-4 w-4 text-accent-400" />
            RetailPOS Free 365
          </div>
          <h2 id="free-pos-home-promo" className="mt-4 max-w-3xl font-display text-display-sm font-semibold sm:text-display-md">
            Your store&apos;s first 365 days, organised from the billing counter up.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            Start with a careful Free POS landing journey before jumping into the app. See what is included, what depends on plan eligibility, and how RetailPOS supports retail operations without exaggerated claims.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={freePosPath} size="lg">
              Explore Free POS
            </ButtonLink>
            <ButtonLink href="/book-demo" variant="inverted" size="lg">
              Book a Demo
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="receipt-tape rounded-lg bg-white p-5 text-ink [--tape-bg:#0f1b2d]">
            <div className="pt-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-600">
                    Free 365 receipt
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold">Day One</p>
                </div>
                <ReceiptText aria-hidden="true" className="h-8 w-8 text-brand-600" />
              </div>
              <ul className="mt-6 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ledger-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href={freePosPath} className="mt-6 inline-flex text-sm font-semibold text-brand-600 underline-offset-2 hover:underline">
                View the Free POS details
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
