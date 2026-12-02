import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import { teamMembers } from "@/lib/site";
import { Award, Dumbbell } from "lucide-react";

export const metadata: Metadata = { title: "Our Team" };

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="THE PEOPLE BEHIND THE GYM"
        title="Good training starts with people."
        text="Meet the coaches guiding strength, group movement, and personal transformations at Afro Stanley's Gym."
        image="/images/gym/scene-04.jpg"
      />
      <section className="section-pad">
        <div className="wrap">
          <SectionHeading
            eyebrow="MEET THE COACHES"
            title="Dedicated trainers in your corner."
            text="Our coaching team brings structured programming, attentive form guidance, and positive energy to every session."
          />
          <div className="service-cards-grid" style={{ marginTop: "40px" }}>
            {teamMembers.map((member) => (
              <article
                key={member.name}
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  overflow: "hidden",
                  border: "1px solid #dfe5dc",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ position: "relative", height: "280px" }}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 760px) 100vw, 25vw"
                    className="cover-image"
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "14px",
                      left: "14px",
                      background: "#104c2a",
                      color: "#fff",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: "999px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Award size={14} /> {member.experience}
                  </span>
                </div>
                <div
                  style={{
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#ef3219",
                    }}
                  >
                    {member.role}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "30px",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#104c2a",
                      margin: 0,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Dumbbell size={14} /> {member.specialty}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#536056",
                      margin: "4px 0 16px",
                    }}
                  >
                    {member.bio}
                  </p>
                  <WhatsAppLink
                    className="button button-small button-dark"
                    message={`Hello Afro Stanley's Gym, I'd like to book a training session with ${member.name}.`}
                  >
                    Train with {member.name}
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
