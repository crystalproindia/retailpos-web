import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftRight, Check, CircleHelp, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadataWithCms } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/jsonld";
import { siteConfig } from "@/config/site";
import { contactConfig, getOfficesForDisplay } from "@/config/contact";
import {
  counterCapabilities,
  dayOneSteps,
  featureAvailability,
  firstYearMilestones,
  freePosFaqs,
  freePosPath,
  freePosSeo,
  freePosSignupUrl,
  industryStories,
} from "@/data/free-pos-software";

const pageUrl = `${siteConfig.url}${freePosPath}`;

export function generateMetadata(): Promise<Metadata> {
  return buildMetadataWithCms(freePosPath, {
    title: freePosSeo.title,
    description: freePosSeo.description,
    path: freePosPath,
    ogImage: freePosSeo.ogImage,
  });
}

function softwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "RetailPOS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: pageUrl,
    description: freePosSeo.description,
    publisher: { "@type": "Organization", name: "CrystalPro Technologies" },
  };
}

function SignupLink({
  children,
  source,
  className,
}: {
  children: ReactNode;
  source: string;
  className?: string;
}) {
  return (
    <a
      href={freePosSignupUrl}
      data-analytics-event={source}
      className={className ?? "inline-flex h-12 items-center justify-center rounded bg-accent-500 px-6 text-base font-medium text-white shadow-card transition-colors hover:bg-accent-600"}
    >
      {children}
    </a>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-xl" aria-label="RetailPOS Free 365 product journey illustration">
      <div className="absolute -inset-6 rounded-xl bg-accent-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-white shadow-raised">
        <div className="free-pos-grid border-b border-line bg-paper px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">
                Store setup
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-ink">Day 1 to Day 365</p>
            </div>
            <span className="rounded-full bg-ledger-500/10 px-3 py-1 text-xs font-semibold text-ledger-600">
              Ready to begin
            </span>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[1.08fr,0.92fr]">
          <div className="space-y-4">
            <div className="rounded-lg border border-line bg-ink p-4 text-white">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold">Billing counter</span>
                <span className="rounded bg-accent-500 px-2 py-1 font-mono text-[10px] uppercase tracking-wider">
                  GST ready fields
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Scan", "Bill", "Customer"].map((item) => (
                  <div key={item} className="rounded bg-white/10 p-3 text-center text-xs text-white/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="free-pos-scan rounded-lg border border-line bg-receipt p-4">
              <div className="h-10 bg-barcode text-ink" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Barcode product lookup
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-line bg-paper p-4">
                <p className="text-xs text-ink-muted">Inventory</p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink">Visible</p>
                <div className="mt-3 h-2 rounded-full bg-line">
                  <div className="h-2 w-2/3 rounded-full bg-ledger-500" />
                </div>
              </div>
              <div className="rounded-lg border border-line bg-paper p-4">
                <p className="text-xs text-ink-muted">Customer</p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink">Profile</p>
                <div className="mt-3 space-y-1">
                  <span className="block h-2 rounded bg-line" />
                  <span className="block h-2 w-2/3 rounded bg-line" />
                </div>
              </div>
            </div>
          </div>

          <div className="receipt-tape rounded-lg border border-line p-5 [--tape-bg:#ffffff]">
            <div className="pt-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                RetailPOS receipt
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-ink">365</p>
              <p className="text-sm text-ink-muted">days to organise the counter</p>
              <div className="my-5 border-t border-dashed border-line" />
              {["Products added", "GST fields prepared", "Invoice workflow", "Reports reviewed"].map((item) => (
                <div key={item} className="mb-3 flex items-center justify-between gap-3 text-sm">
                  <span>{item}</span>
                  <Check aria-hidden="true" className="h-4 w-4 text-ledger-600" />
                </div>
              ))}
              <div className="mt-5 h-8 bg-barcode text-ink/80" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-600">{eyebrow}</p>
      <h2 className="mt-3 font-display text-display-md font-semibold text-ink sm:text-display-lg">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{text}</p> : null}
    </div>
  );
}

export default function FreePosSoftwarePage() {
  const offices = getOfficesForDisplay();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Free POS Software", path: freePosPath },
          ]),
          softwareJsonLd(),
          faqJsonLd(freePosFaqs),
        ]}
      />

      <section className="overflow-hidden border-b border-line bg-receipt">
        <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.95fr,1.05fr] lg:items-center lg:py-20">
          <div>
            <Badge tone="accent">RetailPOS Free 365</Badge>
            <h1 className="mt-5 font-display text-display-md font-bold text-ink sm:text-display-lg lg:text-display-xl">
              <span className="block text-accent-600">Free Retail POS Software{" "}</span>
              <span className="block">for 365 Days</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
              Your retail business. Ready from day one. Start GST billing, organise products, track inventory,
              manage customers, and run your retail operations with RetailPOS.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SignupLink source="free_pos_hero_signup">Start My Free 365 Days</SignupLink>
              <a
                href="#day-one-setup"
                className="inline-flex h-12 items-center justify-center rounded border border-brand-200 px-6 text-base font-medium text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
              >
                See How It Works
              </a>
            </div>
            <p className="mt-5 text-sm text-ink-muted">
              Email verification is used in the current signup flow. Features and limits depend on the active plan and entitlement policy.
            </p>
          </div>
          <HeroVisual />
        </Container>
      </section>

      <Section tone="white" aria-labelledby="what-is-free-365">
        <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="What is RetailPOS Free 365?"
            title="A first-year retail operating base, not a vague trial page."
            text="Free 365 is an entry plan intended to help retailers begin using RetailPOS through the application at app.retailpos.biz. Premium capabilities are not automatically enabled, and usage limits remain controlled by the selected plan and current entitlement policy."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Application signup", "Visitors create their account through the RetailPOS application."],
              ["Email verification", "The current signup path uses email verification before setup continues."],
              ["Supported operations", "RetailPOS helps organise billing, products, inventory, customers and reporting where enabled."],
              ["Clear limits", "Exact product, user, outlet and premium-module limits are not guessed on this page."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-lg border border-line bg-paper p-5">
                <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="day-one-setup" tone="paper" aria-labelledby="day-one-heading">
        <SectionHeading
          eyebrow="Day One setup"
          title="Open the store, then organise the counter."
          text="The first setup path is written as a retail workflow, so every step connects to how a shop actually prepares to bill, stock and serve customers."
        />
        <div className="mt-10 rounded-xl border border-line bg-white p-4 shadow-card">
          <ol className="grid gap-3 lg:grid-cols-5">
            {dayOneSteps.map((step, index) => (
              <li key={step.title} className="relative rounded-lg border border-line bg-receipt p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 font-mono text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-600">
                  {step.label}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="counter-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.15fr] lg:items-center">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-200">
              One counter, complete control
            </p>
            <h2 id="counter-heading" className="mt-3 font-display text-display-md font-semibold text-white sm:text-display-lg">
              Billing, products, stock and customers on one operating surface.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              RetailPOS Free 365 introduces the structure: a counter that can connect item lookup, customer records,
              invoice preparation and operational visibility without promising automatic outcomes.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {counterCapabilities.map((item) => (
                <article key={item.title} className="rounded-lg border border-white/10 bg-white p-5 text-ink">
                  <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="industries-heading">
        <SectionHeading
          eyebrow="Built for retail industries"
          title="Choose the retail story closest to your counter."
          text="Each industry view uses cautious, supported language. More specialised features should be confirmed with RetailPOS before rollout planning."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {industryStories.map((industry, index) => (
            <details key={industry.name} open={index === 0} className="group rounded-lg border border-line bg-paper p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-ink focus-visible:ring-2 focus-visible:ring-brand-500">
                {industry.name}
                <span className="text-sm font-medium text-accent-600 group-open:hidden">Open</span>
                <span className="hidden text-sm font-medium text-accent-600 group-open:inline">Selected</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{industry.copy}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-white p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    Product categories
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {industry.categories.map((category) => (
                      <span key={category} className="rounded-full bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-600">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    Relevant capabilities
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-ink-soft">
                    {industry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ledger-600" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="year-heading">
        <SectionHeading
          eyebrow="Your first 365 days"
          title="A first year shaped around better retail visibility."
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {firstYearMilestones.map(([day, text]) => (
            <li key={day} className="rounded-lg border border-line bg-white p-5 shadow-card">
              <p className="font-display text-2xl font-semibold text-accent-600">{day}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" aria-labelledby="before-with-heading">
        <SectionHeading eyebrow="Before and with RetailPOS" title="Move from scattered processes to a connected retail workflow." />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-line bg-paper p-6">
            <h3 className="font-display text-2xl font-semibold text-ink">Before your retail workflow is organised</h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              {["Billing managed across separate processes", "Product information stored in different places", "Stock updates difficult to review", "Customer history not immediately available", "Reports requiring extra preparation"].map((item) => (
                <li key={item} className="flex gap-3">
                  <ArrowLeftRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-accent-500/20 bg-accent-500/5 p-6">
            <h3 className="font-display text-2xl font-semibold text-ink">With a connected RetailPOS workflow</h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              {["Structured billing", "Organised product catalogue", "Inventory visibility", "Accessible customer history", "Operational reports in one system"].map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ledger-600" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="feature-clarity-heading">
        <SectionHeading
          eyebrow="Feature clarity"
          title="A transparent view of what may be included, limited or plan-gated."
          text="This is deliberately not a fake comparison table. Exact limits, advanced modules and rollout-specific capabilities should be confirmed with RetailPOS."
        />
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-white shadow-card">
          <div className="grid grid-cols-[1fr,0.8fr] border-b border-line bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white sm:grid-cols-[1fr,0.7fr,1.3fr]">
            <span>Capability</span>
            <span>Status</span>
            <span className="hidden sm:block">Plain-language note</span>
          </div>
          {featureAvailability.map((item) => (
            <div key={item.feature} className="grid gap-2 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[1fr,0.7fr,1.3fr]">
              <p className="font-medium text-ink">{item.feature}</p>
              <p className="text-sm font-semibold text-accent-600">{item.status}</p>
              <p className="text-sm leading-relaxed text-ink-muted">{item.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" aria-labelledby="security-heading">
        <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Security and control"
            title="Sensible account control without exaggerated claims."
            text="RetailPOS keeps access and feature availability controlled by the server and account policy. This page does not claim certifications or impossible guarantees."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {["Email-based account verification", "Tenant-separated business records", "Permission-based access", "Server-controlled feature access", "Audit-aware operational changes", "Secure business configuration practices"].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-line bg-paper p-4">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ledger-600" />
                <p className="text-sm font-medium text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="crystalpro-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.2fr]">
          <SectionHeading
            eyebrow="Built by Crystalpro"
            title="Serving Software Smartly."
            text="RetailPOS is developed by CrystalPro Technologies, with public RetailPOS contact routes across India, Singapore and Malaysia."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {offices.map((office) => (
              <article key={office.country} className="rounded-lg border border-line bg-white p-5">
                <h3 className="font-display text-xl font-semibold text-ink">{office.country}</h3>
                <p className="mt-1 text-sm text-ink-muted">{office.city}</p>
                {office.phoneE164 && office.phoneDisplay ? (
                  <a href={`tel:${office.phoneE164}`} className="mt-4 flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-brand-700 hover:underline">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    {office.phoneDisplay}
                  </a>
                ) : null}
                {office.whatsappE164 && office.whatsappDisplay ? (
                  <a href={`https://wa.me/${office.whatsappE164}`} className="mt-2 flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-brand-700 hover:underline" target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp
                  </a>
                ) : null}
              </article>
            ))}
          </div>
          <div className="lg:col-start-2">
            <div className="flex flex-wrap gap-3 text-sm">
              <a href={`mailto:${contactConfig.infoEmail}`} className="inline-flex items-center gap-2 rounded border border-line bg-white px-4 py-2 font-medium text-ink-soft hover:text-brand-700">
                <Mail aria-hidden="true" className="h-4 w-4" />
                {contactConfig.infoEmail}
              </a>
              <a href={`mailto:${contactConfig.globalEmail}`} className="inline-flex items-center gap-2 rounded border border-line bg-white px-4 py-2 font-medium text-ink-soft hover:text-brand-700">
                <Mail aria-hidden="true" className="h-4 w-4" />
                {contactConfig.globalEmail}
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-600">FAQ</p>
            <h2 id="faq-heading" className="mt-3 font-display text-display-md font-semibold text-ink sm:text-display-lg">
              Free POS questions, answered carefully.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              The FAQ avoids invented pricing, plan limits, GST verification claims, fake ratings and unsupported rollout promises.
            </p>
          </div>
          <Accordion items={freePosFaqs} />
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="final-free-pos-cta">
        <div className="grid gap-8 lg:grid-cols-[1fr,auto] lg:items-center">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-200">Day One starts here</p>
            <h2 id="final-free-pos-cta" className="mt-3 font-display text-display-md font-semibold text-white sm:text-display-lg">
              Your Store Is Ready for Day One.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              Create your RetailPOS account, verify your email, and begin preparing your retail workflow.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <SignupLink source="free_pos_final_signup">Start Free for 365 Days</SignupLink>
            <ButtonLink href="/book-demo" variant="inverted" size="lg">
              Talk to RetailPOS
            </ButtonLink>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded border border-white/20 px-6 text-base font-medium text-white transition-colors hover:bg-white/10">
              <CircleHelp aria-hidden="true" className="h-4 w-4" />
              Contact questions
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
