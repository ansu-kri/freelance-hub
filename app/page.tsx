import type { Metadata } from "next";
import Link from "next/link";
import { brand, faqs, processSteps, services } from "./data";
import { ServiceCard } from "./components/service-card";
export const metadata: Metadata = {
  title: "Anshu Dev Studio | Professional Websites & Web Applications",
  description:
    "Anshu Kumari builds responsive business websites, practical React and Next.js applications, and improves existing websites in Bengaluru, India.",
  keywords: [
    "Freelance React Developer India",
    "Next.js Developer Bengaluru",
    "Business Website Development",
    "React and Next.js Development",
    "Website Maintenance and Bug Fixing",
  ],
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    title: "Anshu Dev Studio",
    description:
      "Professional websites and web applications for growing businesses.",
    type: "website",
    locale: "en_IN",
  },
};
function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-heading">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  );
}
export default function Home() {
  return (
    <main>
      <section className="hero light-hero">
        <div className="container hero-grid">
          <div className="animate-in">
            <span className="availability">
              <i className="availability-dot" />
              {brand.availability}
            </span>
            <h1>
              Professional websites & web applications for{" "}
              <span className="gradient-text">growing businesses.</span>
            </h1>
            <p className="hero-copy">
              I’m Anshu, a full-stack developer based in Bengaluru. I help
              businesses and startups build responsive websites, custom web
              applications and improve their existing digital products.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/contact">
                Discuss Your Project <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link className="button button-secondary" href="/projects">
                Explore My Work
              </Link>
            </div>
            <p className="capacity-note">
              Freelance work alongside full-time employment. I confirm project
              fit and available capacity before discussing a schedule.
            </p>
          </div>
          <div className="hero-art">
            <div
              className="website-preview"
              role="img"
              aria-label="Illustrative responsive business website layout"
            >
              <div className="preview-browser">
                <div className="preview-browser-top">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <b>Illustrative website layout</b>
                </div>
                <div className="preview-content">
                  <span className="preview-kicker">A clear place to start</span>
                  <strong>
                    Make it easy to understand what your business does.
                  </strong>
                  <span className="preview-copy">
                    A responsive layout with useful information and a clear
                    contact path.
                  </span>
                  <span className="preview-link">
                    Explore services &nbsp;&rarr;
                  </span>
                </div>
                <div className="preview-sections">
                  <span>What we do</span>
                  <span>How to get in touch</span>
                </div>
              </div>
              <p>Concept visual · not a client project</p>
            </div>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container trust-items">
          <div className="trust-item">
            <strong>~4 years</strong>
            <span>Professional development experience</span>
          </div>
          <div className="trust-item">
            <strong>React & Next.js</strong>
            <span>Modern web development</span>
          </div>
          <div className="trust-item">
            <strong>Frontend + backend</strong>
            <span>Application capabilities</span>
          </div>
          <div className="trust-item">
            <strong>Direct communication</strong>
            <span>Work with the developer</span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Services"
            title="A developer who works closely with you."
            copy="I work with small businesses, local service providers, consultants and startup founders. Start with the outcome you need; we can discuss a practical scope together."
          />
          <div className="card-grid service-grid">
            {services.map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container why-grid">
          <div>
            <SectionTitle
              eyebrow="Working together"
              title="Clear conversations. Practical development."
              copy="Anshu Dev Studio is independently operated by me, Anshu Kumari. You communicate directly with the developer doing the work, from the first discussion to handover."
            />
            <Link className="text-link" href="/about">
              More about how I work <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="why-list">
            <article>
              <span>01</span>
              <div>
                <h3>Discuss before building</h3>
                <p>
                  We clarify the need, assumptions, estimate and timeline first.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Responsive, maintainable work</h3>
                <p>
                  Interfaces are shaped for everyday use across screen sizes.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Hands-on implementation</h3>
                <p>
                  Frontend, backend and integration work are scoped to the
                  project.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Honest capacity</h3>
                <p>
                  Selected freelance projects alongside full-time employment.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Selected work"
            title="See the available work for yourself."
            copy="The supplied portfolio is the verified source for project examples. I’m not presenting unconfirmed client work or outcomes as case studies."
          />
          <div className="work-link-panel">
            <div>
              <span className="project-kicker">Anshu Kumari’s portfolio</span>
              <h3>Web development work and technical background</h3>
              <p>
                Review the project details on the existing portfolio, then get
                in touch to discuss a similar requirement.
              </p>
            </div>
            <a
              className="button button-secondary"
              href="https://ansu-kri.github.io/"
              target="_blank"
              rel="noreferrer"
            >
              Visit portfolio <span aria-hidden="true">&nearr;</span>
            </a>
          </div>
        </div>
      </section>
      <section id="process" className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="Simple process"
            title="A few clear steps from discussion to launch."
            copy="The scope and schedule are agreed before work begins."
          />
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
          <SectionTitle
            eyebrow="Common questions"
            title="A little clarity before you reach out."
            copy="Scope, cost, timeline and capacity are discussed before a project is agreed."
          />
          <div className="faq-list">
            {faqs.slice(0, 5).map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <div className="section-action">
            <Link className="text-link" href="/services">
              Review services and common questions{" "}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <span className="eyebrow">Start with a conversation</span>
              <h2>Have a website or project in mind?</h2>
              <p>
                Tell me a little about what you need. We can discuss the scope,
                budget and next steps.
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
