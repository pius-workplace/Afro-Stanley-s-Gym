"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { plans } from "@/lib/site";


const FILTERS = [
  { id: "all", label: "All Options" },
  { id: "access", label: "Gym Access" },
  { id: "coaching", label: "Guided & Group" },
];

const PLAN_IMAGES = [
  "/images/gym/scene-02.jpg",
  "/images/gym/scene-03.jpg",
  "/images/gym/scene-04.jpg",
  "/images/gym/scene-06.jpg",
];

function getPlanPerks(plan: { note?: string; detail?: string }) {
  return [
    plan.note || "Flexible start option",
    plan.detail || "Tailored floor & training access",
    "Current rates confirmed directly",
    "Coach guidance & onboarding help",
  ];
}

export default function Membership() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPlans = useMemo(() => {
    if (activeFilter === "all") return plans;
    if (activeFilter === "access") {
      return plans.filter((p, idx) => idx < 3 || p.featured);
    }
    return plans.filter(
      (p, idx) =>
        p.featured ||
        idx >= 1 ||
        /coach|group|personal|monthly|weekly/i.test(`${p.name} ${p.detail}`),
    );
  }, [activeFilter]);

  return (
    <>
      <PageHero
        eyebrow="MAKE IT YOURS"
        title="A membership for your rhythm."
        text="Find an option that works with your routine. Ask the team for current prices, inclusions and availability."
        image="/images/gym/scene-01.jpg"
      />

      <section className="section-pad capsule-membership-section">
        <div className="wrap">
          <div className="capsule-header-center">
            <SectionHeading
              light
              eyebrow="WAYS TO JOIN"
              title="Choose How You Move"
              text="Select a focus pill to filter options, then tap any pass to ask the team for current rates and inclusions."
            />

            <div
              className="capsule-filter-pills"
              role="tablist"
              aria-label="Filter membership options"
            >
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(f.id)}
                    className={`capsule-pill-btn ${isActive ? "is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="capsule-cards-grid">
            {filteredPlans.map((plan, index) => {
              const perks = getPlanPerks(plan);
              const imgSrc = PLAN_IMAGES[index % PLAN_IMAGES.length];

              return (
                <Reveal key={plan.name} delay={index * 0.06}>
                  <article
                    className={`capsule-tier-card ${plan.featured ? "is-featured" : ""}`}
                  >
                    <div className="capsule-photo-frame">
                      <Image
                        src={imgSrc}
                        alt={plan.name}
                        fill
                        className="cover-image"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    {plan.featured && (
                      <span className="capsule-popular-tag">
                        POPULAR OPTION
                      </span>
                    )}

                    <h3 className="capsule-tier-title">{plan.name}</h3>

                    <ul className="capsule-perk-list">
                      {perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>

                    <div className="capsule-cta-wrap">
                      <WhatsAppLink
                        className="capsule-enquire-badge"
                        message={`Hello Afro Stanley's Gym, please share the latest price, inclusions and terms for ${plan.name}.`}
                      >
                        Ask Rates 
                      </WhatsAppLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="capsule-bottom-note">
            <div>
              <h2>Questions before joining?</h2>
              <p>
                Ask about access, payment methods, class availability and any
                terms that apply to your preferred membership.
              </p>
            </div>
            <WhatsAppLink
              className="button button-orange"
              message="Hello Afro Stanley's Gym, I have a few questions before joining."
            >
              Talk through the details
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <style jsx>{`
        .capsule-membership-section {
          background: radial-gradient(circle at top, #192b1f 0%, #0d1610 72%);
          color: #ffffff;
        }

        .capsule-header-center {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 36px;
        }

        .capsule-filter-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-top: 22px;
        }

        .capsule-pill-btn {
          padding: 9px 18px;
          border-radius: 999px;
          border: 1px solid rgba(223, 229, 220, 0.25);
          background: rgba(255, 255, 255, 0.06);
          color: #e6ede7;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .capsule-pill-btn:hover {
          border-color: #ef3219;
          color: #ffffff;
        }

        .capsule-pill-btn.is-active {
          background: #ef3219;
          border-color: #ff5739;
          color: #ffffff;
        }

        .capsule-cards-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .capsule-tier-card {
          background: linear-gradient(
            180deg,
            rgba(25, 38, 29, 0.92) 0%,
            rgba(16, 26, 19, 0.96) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px 999px 220px 220px;
          padding: 18px 22px 32px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .capsule-tier-card.is-featured {
          border-color: #ef3219;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.4);
        }

        .capsule-photo-frame {
          position: relative;
          width: 100%;
          max-width: 240px;
          aspect-ratio: 1 / 1;
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 14px;
          border: 3px solid rgba(255, 255, 255, 0.18);
        }

        .capsule-popular-tag {
          display: inline-block;
          background: rgba(239, 50, 25, 0.18);
          color: #ff6b57;
          border: 1px solid rgba(239, 50, 25, 0.45);
          border-radius: 999px;
          padding: 3px 10px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .capsule-tier-title {
          font-family: var(--font-display, inherit);
          font-size: 20px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin: 0 0 14px;
          color: #ffffff;
        }

        .capsule-perk-list {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
          width: 100%;
          max-width: 250px;
        }

        .capsule-perk-list li {
          font-size: 12px;
          color: #d6e0d8;
          padding: 8px 4px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          line-height: 1.35;
        }

        .capsule-perk-list li:last-child {
          border-bottom: none;
        }

        .capsule-cta-wrap {
          margin-top: auto;
        }

        .capsule-enquire-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ef3219;
          color: #ffffff;
          border: 1px solid #ff5739;
          padding: 9px 18px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 0.15s ease;
        }

        .capsule-enquire-badge:hover {
          background: #d62811;
        }

        .capsule-bottom-note {
          margin-top: 44px;
          padding: 24px;
          border-radius: 18px;
          background: #19261d;
          border: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .capsule-bottom-note h2 {
          margin: 0 0 6px;
          font-size: 22px;
          color: #ffffff;
        }

        .capsule-bottom-note p {
          margin: 0;
          font-size: 13px;
          color: #c9d4cb;
        }

        @media (min-width: 768px) {
          .capsule-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1080px) {
          .capsule-cards-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </>
  );
}
