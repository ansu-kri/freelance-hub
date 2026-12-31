import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "../data";
export const metadata: Metadata = {
  title: "About Anshu Kumari",
  description:
    "Meet Anshu Kumari, an independent full-stack developer in Bengaluru with approximately four years of professional experience.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/about" }
    : undefined,
};
export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About the studio</span>
          <h1>Independent by design. Built around your goals.</h1>
          <p>
            Anshu Dev Studio is a founder-led freelance development business. I
            work directly with businesses and founders to build useful websites
            and web applications, improve existing products and support
            deployment.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <div
            className="founder-art"
            role="img"
            aria-label="Anshu Kumari monogram illustration"
          >
            <div className="founder-monogram">AK</div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">
              Founder & developer · {brand.location}
            </span>
            <h2>Hi, I’m Anshu.</h2>
            <p>
              I’m a full-stack developer with approximately four years of
              professional experience building web interfaces and application
              features with React, Next.js and modern JavaScript technologies.
            </p>
            <p>
              Through Anshu Dev Studio, I work directly with businesses,
              consultants and founders to build professional websites, practical
              web applications and improve existing products.
            </p>
            <p>
              I’m currently balancing freelance projects with full-time
              employment, with around 5-7 hours per week for freelance work and
              business development. I confirm fit and capacity before offering a
              schedule.
            </p>
            <h3>How I approach the work</h3>
            <div className="principle-grid">
              <article>
                <strong>Clear communication</strong>
                <span>Direct conversations and visible decisions.</span>
              </article>
              <article>
                <strong>Sensible scope</strong>
                <span>Practical recommendations tied to the actual need.</span>
              </article>
              <article>
                <strong>Maintainable code</strong>
                <span>Responsive interfaces and understandable handover.</span>
              </article>
              <article>
                <strong>Reliable delivery</strong>
                <span>Testing and deployment support agreed in scope.</span>
              </article>
            </div>
            <h3>Technical strengths</h3>
            <div className="skill-list">
              {[
                "React / Next.js",
                "TypeScript / JavaScript",
                "Tailwind CSS",
                "Node.js / Express",
                "MongoDB / SQL",
                "APIs and integrations",
                "AWS / Docker / Vercel",
              ].map((item) => (
                <span className="badge" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <Link className="button" href="/contact">
                Discuss a Project
              </Link>
              <Link className="button button-secondary" href="/projects">
                View selected work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
