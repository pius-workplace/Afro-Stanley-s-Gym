"use client";

import Image from "next/image";
import { Quote, Star, Trophy } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import { testimonialsList, transformations } from "@/lib/site";

export default function StoriesAndHighlights() {
  return (
    <>
      <section className="section-pad">
        <div className="wrap">
          <SectionHeading
            eyebrow="MEMBER STORIES"
            title="Every member has a story."
            text="Consistent training, supportive coaching, and a community that celebrates every milestone."
          />

          <div className="service-cards-grid" style={{ marginTop: "36px" }}>
            {testimonialsList.map((item) => (
              <article
                key={item.name}
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  padding: "24px",
                  border: "1px solid #dfe5dc",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "14px",
                  }}
                >
                  <Quote size={20} color="#104c2a" />
                  <div style={{ display: "flex", gap: "3px" }}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={15}
                        color="#f59e0b"
                        fill="#f59e0b"
                      />
                    ))}
                  </div>
                </div>

                <p
                  style={{
                    color: "#1d261f",
                    lineHeight: 1.7,
                    marginBottom: "16px",
                  }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="cover-image"
                    />
                  </div>
                  <div>
                    <strong style={{ display: "block", color: "#101410" }}>
                      {item.name}
                    </strong>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#104c2a",
                        fontWeight: 700,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-pad"
        style={{ backgroundColor: "#101a13", color: "#ffffff" }}
      >
        <div className="wrap">
          <p style={{ color: "#f2c84b", opacity: 1, fontWeight: 800 }}>
            PROGRESS HIGHLIGHTS
          </p>
          <h2 style={{ color: "#ffffff", marginBottom: "12px" }}>
            Results built through consistency.
          </h2>
          <p
            style={{
              color: "#e6eee8",
              maxWidth: "620px",
              marginBottom: "36px",
            }}
          >
            Milestones achieved through structured training and dedicated
            coaching.
          </p>

          <div className="service-cards-grid">
            {transformations.map((t) => (
              <article
                key={t.member}
                style={{
                  backgroundColor: "#19261d",
                  borderRadius: "20px",
                  padding: "20px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#ffffff",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <strong style={{ fontSize: "20px", color: "#ffffff" }}>
                    {t.member}
                  </strong>
                  <span style={{ color: "#ff6b4a", fontWeight: 800 }}>
                    {t.result}
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: "170px",
                      borderRadius: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={t.beforeImage}
                      alt={`${t.member} start`}
                      fill
                      sizes="(max-width: 768px) 45vw, 240px"
                      className="cover-image"
                    />
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: "170px",
                      borderRadius: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={t.afterImage}
                      alt={`${t.member} progress`}
                      fill
                      sizes="(max-width: 768px) 45vw, 240px"
                      className="cover-image"
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                    fontSize: "12px",
                    color: "#e6eee8",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      color: "#f2c84b",
                      fontWeight: 700,
                    }}
                  >
                    <Trophy size={14} /> {t.duration}
                  </span>
                  <span>{t.focus}</span>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "32px" }}>
            <WhatsAppLink
              className="button button-orange"
              message="Hello Afro Stanley's Gym, I'd like to start my own transformation journey."
            >
              Start your transformation
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
