"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, UserPlus, X } from "lucide-react";
import { navItems } from "@/lib/site";
import WhatsAppLink from "./WhatsAppLink";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.webp"
            alt="Afro Stanley's Gym emblem"
            width={62}
            height={62}
            priority
          />
          <strong>Afro Stanley&apos;s Gym</strong>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) =>
            item.children ? (
              <div
                className="nav-dropdown"
                key={item.label}
                onMouseEnter={() => setMoreOpen(true)}
                onMouseLeave={() => setMoreOpen(false)}
              >
                <button
                  type="button"
                  className={`nav-link ${item.children.some((c) => c.href === pathname) ? "active" : ""}`}
                  onClick={() => setMoreOpen(!moreOpen)}
                  aria-expanded={moreOpen}
                >
                  {item.label} <ChevronDown size={14} />
                </button>
                {moreOpen && (
                  <div className="dropdown-panel">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMoreOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="nav-actions">
          <a
            href={`https://wa.me/254790509670?text=${encodeURIComponent(
              "Hello Afro Stanley's Gym, I'd like to join the gym.",
            )}`}
            target="_blank"
            rel="noreferrer"
            className="button button-small button-orange nav-join"
          >
            <UserPlus size={16} />
            <span>Join the gym</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label} className="mobile-group">
                <span>{item.label}</span>
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <WhatsAppLink
            className="button button-orange"
            message="Hello Afro Stanley's Gym, I'd like to join the gym."
          >
            Join the gym
          </WhatsAppLink>
        </nav>
      )}
    </header>
  );
}
