import type { Metadata } from "next";
import Link from "next/link";
import { faqs, pricing, processSteps, services } from "../data";
import { ServiceCard } from "../components/service-card";
export const metadata: Metadata = {
  title: "Services",
  description:
    "Business website development, React and Next.js web development, and website maintenance from Anshu Dev Studio in Bengaluru.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/services" }
    : undefined,
};
export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Development help for your website or next web project.</h1>
          <p>
            I work with small businesses, professionals, consultants, startups
            and agencies that need a practical development partner. Here are
            three clear ways I can help.
          </p>
          <Link className="button" href="/contact">
            Discuss Your Project <span aria-hidden="true">&rarr:</span>
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="card-grid service-grid">
            {services.map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Service details</span>
          <h2 className="section-heading">What the work can include.</h2>
          {services.map((service, index) => (
            <article
              className="service-detail"
              id={service.slug}
              key={service.slug}
            >
              <div>
                <span className="service-index">0{index + 1}</span>
                <h2>{service.title}</h2>
                <p>
                  <strong>Best for:</strong> {service.bestFor}
                </p>
                <p>{service.problem}</p>
                <p>
                  <strong>Starting guidance:</strong> {service.pricingLabel}
                </p>
                <Link className="text-link" href="/contact">
                  Discuss Your Project <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
              <div className="detail-content">
                <div className="detail-columns">
                  <div>
                    <h3>Possible deliverables</h3>
                    <ul>
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <h3 className="commercial-heading">Useful inputs</h3>
                    <ul>
                      {service.inputs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Relevant technology</h3>
                    <div className="badges">
                      {service.technologies.map((item) => (
                        <span className="badge" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <h3 className="commercial-heading">
                      Not included unless quoted
                    </h3>
                    <ul>
                      {service.outOfScope.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Indicative starting prices</span>
          <h2 className="section-heading">
            A useful starting point, not a fixed promise.
          </h2>
          <p className="section-copy">
            Final estimates depend on scope, content readiness, integrations and
            complexity. Schedule and availability are confirmed after
            discussion.
          </p>
          <div className="pricing-grid">
            {pricing.slice(0, 3).map((item) => (
              <article className="surface-card" key={item.slug}>
                <span className="project-kicker">{item.name}</span>
                <div className="price" style={{ marginTop: 12 }}>
                  {item.price}
                </div>
                <p className="pricing-note">{item.outcome}</p>
                <Link className="text-link" href={item.serviceHref}>
                  Discuss this service <span aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link className="text-link" href="/pricing">
              See pricing guidance and scope notes{" "}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Four steps</span>
          <h2 className="section-heading">How a project moves forward.</h2>
          <div className="steps steps-four">
            {processSteps.map(([number, title, copy]) => (
              <article className="step" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Common questions</span>
          <h2 className="section-heading">Good to know before we start.</h2>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <span className="eyebrow">
                Scope and capacity confirmed first
              </span>
              <h2>Not sure where to begin?</h2>
              <p>
                Tell me what you need and I’ll help clarify a practical next
                step.
              </p>
            </div>
            <Link className="button" href="/contact">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
