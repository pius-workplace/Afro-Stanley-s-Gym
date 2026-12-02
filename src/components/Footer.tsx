import Link from "next/link";
import { Instagram, Facebook, Music2, MapPin, Phone, Mail } from "lucide-react";
import { site, navItems } from "@/lib/site";

export default function Footer() {
  const links = navItems
    .flatMap((item) => item.children || [item])
    .filter((item) => item.href !== "#more");

  // Split navigation links evenly into two 6-link columns
  const midpoint = Math.ceil(links.length / 2);
  const primaryLinks = links.slice(0, midpoint);
  const secondaryLinks = links.slice(midpoint);

  return (
    <footer className="footer">
      <div className="footer-main wrap">
        {/* Left Side: Clean Brand Statement (No WhatsApp button) */}
        <div className="footer-lead">
          <p className="eyebrow">MAKE YOUR NEXT MOVE</p>
          <h2>
            Show up for <em>yourself.</em>
          </h2>
          <p className="footer-description">
            A welcoming place to move, train and make fitness part of your
            everyday routine.
          </p>
        </div>

        {/* Right Side: Balanced Columns */}
        <div className="footer-columns">
          {/* Column 1: Explore */}
          <div className="footer-col">
            <h3>Explore</h3>
            {primaryLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 2: The Gym */}
          <div className="footer-col">
            <h3>The Gym</h3>
            {secondaryLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 3: Visit & Contact */}
          <div className="footer-col">
            <h3>Visit &amp; Contact</h3>
            <p className="footer-contact-item">
              <MapPin size={16} />
              <span>{site.location}</span>
            </p>
            <a
              href={`tel:${site.phone.replaceAll(" ", "")}`}
              className="footer-contact-item"
            >
              <Phone size={16} />
              <span>{site.phone}</span>
            </a>
            {site.phoneAlt && (
              <a
                href={`tel:${site.phoneAlt.replaceAll(" ", "")}`}
                className="footer-contact-item"
              >
                <Phone size={16} />
                <span>{site.phoneAlt}</span>
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} className="footer-contact-item">
                <Mail size={16} />
                <span>{site.email}</span>
              </a>
            )}
            <p className="footer-hours">{site.hours}</p>
          </div>
        </div>
      </div>

      {/* Standalone Social Media Bar */}
      <div className="footer-social-bar wrap">
        <span className="footer-social-label">Follow the movement</span>
        <div className="footer-socials" aria-label="Social media channels">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="social-pill"
          >
            <Instagram size={17} />
            <span>Instagram</span>
          </a>
          <a
            href={site.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="social-pill"
          >
            <Facebook size={17} />
            <span>Facebook</span>
          </a>
          <a
            href={site.tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="social-pill"
          >
            <Music2 size={17} />
            <span>TikTok</span>
          </a>
        </div>
      </div>

      {/* Bottom Legal Bar (Privacy & Terms separated here) */}
      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} Afro Stanley&apos;s Gym. All rights
          reserved.
        </span>

        <div className="footer-legal">
          <Link href="/privacy">Privacy policy</Link>
          <span aria-hidden="true">•</span>
          <Link href="/terms">Terms &amp; conditions</Link>
        </div>

        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
