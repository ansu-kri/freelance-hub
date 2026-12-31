import type { Metadata } from "next";
import { InquiryForm } from "../components/inquiry-form";
export const metadata: Metadata = {
  title: "Project Inquiry",
  description:
    "Tell Anshu Dev Studio what you want to build or improve. Scope, fit and availability are confirmed before a quote.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/contact" }
    : undefined,
};
export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Project inquiry</span>
          <h1>Tell me what you’re trying to build or improve.</h1>
          <p>
            I’ll review the requirement and get back to you about project fit
            and the next step. Scope and availability are confirmed before a
            quote.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <h2>A few details are enough to begin.</h2>
            <p>
              Share the business context, who the work is for and the problem
              you want to solve. A polished specification is not needed for an
              initial conversation.
            </p>
            <div className="surface-card" style={{ marginTop: 24 }}>
              <span className="project-kicker">What happens next</span>
              <ul className="card-list">
                <li>I review your requirement and current capacity</li>
                <li>We clarify priorities, assumptions and scope</li>
                <li>You receive a tailored estimate and milestones</li>
                <li>
                  Work starts after written scope approval and an agreed advance
                </li>
              </ul>
            </div>
            <p className="field-hint" style={{ marginTop: 20 }}>
              Founder-led, based in Bengaluru, India. Selected freelance
              projects only.
            </p>
          </aside>
          <InquiryForm />
        </div>
      </section>
    </main>
  );
}
