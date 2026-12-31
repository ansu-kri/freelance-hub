import Link from "next/link";
import { brand, services } from "../data";
import { CurrentYear } from "./current-year";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link className="brand" href="/">
              <span className="brand-mark" aria-hidden="true">
                AD
              </span>
              <span>{brand.name}</span>
            </Link>
            <p>
              Independent, hands-on development for businesses and startups. I
              build useful websites and applications and help keep existing
              products running smoothly.
            </p>
            <span className="footer-location">{brand.location}</span>
          </div>
          <div>
            <h2 className="footer-title">Explore</h2>
            <div className="footer-links">
              <Link href="/services">Services</Link>
              <Link href="/projects">Selected work</Link>
              <Link href="/about">About Anshu</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h2 className="footer-title">Core services</h2>
            <div className="footer-links">
              {services.map((service) => (
                <Link href={`/services/${service.slug}`} key={service.slug}>
                  {service.navTitle}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="footer-title">Discuss a project</h2>
            <div className="footer-links">
              <Link href="/contact">Share what you need ↗</Link>
              <span>Direct communication with the developer</span>
              <span>Selected freelance work, subject to availability</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            ©<CurrentYear /> {brand.name} · {brand.founder}
          </span>
          <span>Independent studio · {brand.location}</span>
        </div>
      </div>
    </footer>
  );
}
