import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Review the existing portfolio supplied by Anshu Kumari and discuss relevant development experience for your project.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/projects" }
    : undefined,
};
export default function ProjectsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Selected work</span>
          <h1>Review the portfolio directly.</h1>
          <p>
            The supplied portfolio is the verified source for available project
            examples. I’m not presenting unconfirmed client roles, project
            outcomes or screenshots as case studies here.
          </p>
          <div className="hero-actions">
            <a
              className="button"
              href="https://ansu-kri.github.io/"
              target="_blank"
              rel="noreferrer"
            >
              Open Anshu’s portfolio <span aria-hidden="true">&nearr;</span>
            </a>
            <Link className="button button-secondary" href="/contact">
              Discuss similar work
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="work-link-panel">
            <div>
              <span className="project-kicker">Founder portfolio</span>
              <h2>Web development work by Anshu Kumari</h2>
              <p>
                Use the existing portfolio to review its project information and
                technical background. Case studies can be added here when
                project roles, context and visuals are confirmed.
              </p>
            </div>
            <a
              className="button button-secondary"
              href="https://ansu-kri.github.io/"
              target="_blank"
              rel="noreferrer"
            >
              Visit existing portfolio <span aria-hidden="true">&nearr;</span>
            </a>
          </div>
          <p className="portfolio-note">
            No filtering is shown because there are not enough verified project
            entries in this site’s data to make categories useful.
          </p>
        </div>
      </section>
    </main>
  );
}
