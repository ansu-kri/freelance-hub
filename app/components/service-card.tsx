import Link from "next/link";
import type { Service } from "../data";
export function ServiceCard({ service }: { service: Service }) {
  const mark =
    service.slug === "business-websites"
      ? "WEB"
      : service.slug === "web-applications"
        ? "WEB"
        : "FIX";
  return (
    <article className="surface-card service-card">
      <span className="service-mark" aria-hidden="true">
        {mark}
      </span>
      <p className="project-kicker">{service.navTitle}</p>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <div className="best-for">
        <strong>Best for</strong>
        <span>{service.bestFor}</span>
      </div>
      <ul className="card-list">
        {service.deliverables.slice(0, 4).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link className="text-link" href={`/services#${service.slug}`}>
        Learn more <span aria-hidden="true">&rarr;</span>
      </Link>
      <Link className="text-link service-cta" href="/contact">
        Discuss this service
      </Link>
    </article>
  );
}
