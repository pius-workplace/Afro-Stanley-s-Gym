// src/components/AboutEditorial.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { ArrowUpRight, Check, Dumbbell } from "lucide-react";

const pillars = [
  { metric: "Utawala", label: "Eastern Bypass hub" },
  { metric: "Daily", label: "Structured sessions" },
  { metric: "All Levels", label: "Beginner to athlete" },
  { metric: "Direct", label: "Coach guidance" },
];

const checklist = [
  "Welcoming floor built for real movement and consistency",
  "Supportive coaches who focus on form and steady progress",
  "Flexible training rhythm suited to everyday life",
  "Community energy that keeps showing up rewarding",
];

export default function AboutEditorial({ location }: { location: string }) {
  return (
    <section className="section-pad village-about-section">
      <div className="wrap">
        <div className="village-about-grid">
          <Reveal className="village-about-left">
            <p className="eyebrow">ABOUT AFRO STANLEY&apos;S</p>
            <h2 className="village-about-title">
              A Space for <em>Real Movement</em>
            </h2>
            <p className="village-about-lead">
              Every person arrives with a different story, a different starting
              point and a different reason to move. The right environment makes
              it easier to begin and keep going.
            </p>

            <div className="village-stats-grid">
              {pillars.map((item) => (
                <div key={item.label} className="village-stat-item">
                  <div className="village-stat-value">{item.metric}</div>
                  <div className="village-stat-label">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="village-about-actions">
              <WhatsAppLink
                className="button button-dark button-small"
                message="Hello Afro Stanley's Gym, I'd like to learn more about the gym and visit."
              >
                Talk to our team <ArrowUpRight size={15} />
              </WhatsAppLink>
              <Link href="/timetable" className="text-link">
                View timetable
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="village-about-center">
            <div className="village-photo-stack">
              <div className="village-photo-top">
                <Image
                  src="/images/gym/scene-01.jpg"
                  alt="Training space at Afro Stanley's Gym"
                  fill
                  className="cover-image"
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
              </div>

              <div className="village-photo-main">
                <Image
                  src="/images/gym/scene-04.jpg"
                  alt="Fitness conditioning inside Afro Stanley's Gym"
                  fill
                  className="cover-image"
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
                <div className="village-green-badge" aria-hidden="true">
                  <Dumbbell size={20} />
                  <span>
                    Move with
                    <br />
                    purpose
                  </span>
                </div>
              </div>

              <div className="village-photo-bottom">
                <Image
                  src="/images/gym/scene-06.jpg"
                  alt="Group floor session at Afro Stanley's Gym"
                  fill
                  className="cover-image"
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18} className="village-about-right">
            <h3 className="village-side-heading">
              Find Your Space in Utawala, Built Around Consistency
            </h3>
            <p className="village-side-copy">
              Located at {location}, Afro Stanley&apos;s Gym brings together
              strength training, conditioning, and group sessions in a grounded
              local setting. Start a conversation with the team to explore what
              fits your schedule best.
            </p>

            <ul className="village-checklist">
              {checklist.map((line) => (
                <li key={line}>
                  <Check size={16} className="village-check-icon" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <p className="village-footnote">
              * Session availability, coaching times, and current packages are
              confirmed directly with the gym team.
            </p>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        .village-about-section {
          background: #f6f7f5;
          color: #131814;
        }

        .village-about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
          align-items: center;
        }

        .village-about-title {
          font-size: clamp(32px, 4vw, 44px);
          line-height: 1.08;
          margin: 8px 0 14px;
          color: #101410;
        }

        .village-about-lead {
          font-size: 14px;
          line-height: 1.65;
          color: #4a574d;
          margin: 0 0 24px;
        }

        .village-stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px 20px;
          margin-bottom: 24px;
        }

        .village-stat-value {
          font-family: var(--font-display, inherit);
          font-size: 24px;
          font-weight: 800;
          color: #104c2a;
          line-height: 1.1;
        }

        .village-stat-label {
          font-size: 12px;
          color: #536056;
          margin-top: 3px;
        }

        .village-about-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
        }

        .village-photo-stack {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-width: 390px;
          margin: 0 auto;
        }

        .village-photo-top,
        .village-photo-bottom {
          position: relative;
          height: 112px;
          border-radius: 12px;
          overflow: hidden;
          width: 78%;
          margin: 0 auto;
        }

        .village-photo-main {
          position: relative;
          height: 196px;
          border-radius: 14px;
          overflow: hidden;
          width: 100%;
        }

        .village-green-badge {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: #14532d;
          color: #ffffff;
          border-radius: 12px;
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.25;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
        }

        .village-side-heading {
          font-size: clamp(24px, 2.8vw, 32px);
          line-height: 1.15;
          margin: 0 0 12px;
          color: #101410;
        }

        .village-side-copy {
          font-size: 14px;
          line-height: 1.65;
          color: #4a574d;
          margin: 0 0 18px;
        }

        .village-checklist {
          list-style: none;
          padding: 0;
          margin: 0 0 18px;
          display: grid;
          gap: 10px;
        }

        .village-checklist li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #1a241d;
        }

        .village-check-icon {
          color: #14532d;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .village-footnote {
          font-size: 11px;
          color: #6b776e;
          margin: 0;
        }

        @media (min-width: 960px) {
          .village-about-grid {
            grid-template-columns: 1fr 1.05fr 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
}
