import type { Metadata } from "next";
import Link from "next/link";
import { commercialNotes, faqs, pricing } from "../data";
export const metadata: Metadata = {
  title: "Pricing & Project Estimates",
  description:
    "Indicative starting prices for business websites, custom web applications, MVPs and website support from Anshu Dev Studio in Bengaluru.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/pricing" }
    : undefined,
};
export default function PricingPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Pricing guidance</span>
          <h1>Clear starting points. A quote shaped around the work.</h1>
          <p>
            These are initial business estimates, not fixed offers. The final
            quote depends on scope, content readiness, integrations, complexity
            and current availability.
          </p>
          <Link className="button" href="/contact">
            Request a tailored quote <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="pricing-grid pricing-grid-wide">
            {pricing.map((item) => (
              <article className="surface-card price-card" key={item.slug}>
                <span className="project-kicker">{item.name}</span>
                <div className="price">
                  {item.price}
                  <small> · starting estimate</small>
                </div>
                <p className="price-best">
                  <strong>Best for</strong>
                  {item.bestFor}
                </p>
                <p>{item.outcome}</p>
                <h3>May include</h3>
                <ul className="card-list">
                  {item.included.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
                <p className="pricing-note">
                  <strong>Scope note:</strong> {item.assumptions}
                </p>
                <p className="pricing-note">
                  <strong>Timeline:</strong> {item.timeline}
                </p>
                <Link className="text-link" href={`${item.serviceHref}`}>
                  Explore the related service{" "}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link className="text-link" href="/contact">
                  Discuss this package
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container pricing-guidance">
          <div>
            <span className="eyebrow">What changes an estimate</span>
            <h2 className="section-heading">
              Scope, readiness and integrations matter.
            </h2>
            <p className="section-copy">
              The estimate follows a review of what needs to be built, who will
              use it, the content and assets available, and any systems it needs
              to connect with.
            </p>
          </div>
          <div className="surface-card">
            <h3>Generally discussed in a proposal</h3>
            <ul className="card-list">
              {[
                "Agreed deliverables and assumptions",
                "Responsive interface and relevant testing",
                "Milestones and feedback points",
                "Deployment and practical handover",
              ].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3 className="commercial-heading">Costs and scope</h3>
            <ul className="card-list">
              {commercialNotes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">How projects begin</span>
          <h2 className="section-heading">
            A proposal makes the agreement clear.
          </h2>
          <p className="section-copy">
            Work begins after written scope approval and an agreed advance
            payment. A small project may use an advance to reserve the work and
            the balance before final handover; the exact payment schedule is
            agreed in the proposal. The schedule also accounts for content,
            approvals and feedback.
          </p>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Frequently asked</span>
          <h2 className="section-heading">Pricing and project fit.</h2>
          <div className="faq-list">
            {faqs
              .filter(
                ([question]) =>
                  question.includes("cost") ||
                  question.includes("payments") ||
                  question.includes("How long") ||
                  question.includes("SaaS"),
              )
              .map(([q, a]) => (
                <details className="faq-item" key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <span className="eyebrow">Tell me what you need</span>
              <h2>Need an estimate for your project?</h2>
              <p>
                I’ll review the requirements and confirm whether the scope and
                timing fit current availability.
              </p>
            </div>
            <Link className="button" href="/contact">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
