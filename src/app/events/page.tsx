import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import { upcomingEvents } from "@/lib/site";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Events & Challenges" };

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="WHAT'S HAPPENING"
        title="Make a date with movement."
        text="Community crew workouts, strength clinics, and transformation challenges happening at Afro Stanley's Gym."
        image="/images/gym/scene-06.jpg"
      />
      <section className="section-pad">
        <div className="wrap">
          <SectionHeading
            eyebrow="GYM EVENTS"
            title="Stay close to what's happening."
            text="Join our regular Saturday crew challenges, monthly coaching clinics, and community fitness sessions."
          />
          <div className="service-cards-grid" style={{ marginTop: "40px" }}>
            {upcomingEvents.map((event) => (
              <article
                key={event.title}
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  overflow: "hidden",
                  border: "1px solid #dfe5dc",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ position: "relative", height: "230px" }}>
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="cover-image"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "14px",
                      left: "14px",
                      background: "#ef3219",
                      color: "#fff",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: "999px",
                    }}
                  >
                    {event.tag}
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
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#104c2a",
                    }}
                  >
                    <CalendarDays size={15} /> {event.date}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "28px",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    {event.title}
                  </h3>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "12px",
                      color: "#536056",
                    }}
                  >
                    <MapPin size={14} /> {event.location}
                  </span>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#536056",
                      margin: "4px 0 16px",
                    }}
                  >
                    {event.description}
                  </p>
                  <WhatsAppLink
                    className="button button-small button-orange"
                    message={`Hello Afro Stanley's Gym, I'd like to register for ${event.title}.`}
                  >
                    Join this event <ArrowUpRight size={15} />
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
