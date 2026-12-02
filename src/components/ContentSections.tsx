import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WhatsAppLink from "./WhatsAppLink";
import { site } from "@/lib/site";

export function ImageText({
  eyebrow,
  title,
  text,
  image,
  reverse = false,
  cta = "Talk to the team",
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
  cta?: string;
}) {
  return (
    <section
      className={`image-text-section section-pad ${reverse ? "reverse" : ""}`}
    >
      <div className="wrap image-text-grid">
        <Reveal>
          <div className="image-text-photo">
            <Image
              src={image}
              alt={title.replace(/<[^>]*>/g, "")}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              className="cover-image"
            />
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="image-text-copy">
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            <p>{text}</p>
            <WhatsAppLink
              className="text-link"
              message={`Hello Afro Stanley's Gym, ${cta.toLowerCase()}.`}
            >
              {cta} <ArrowUpRight size={16} />
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function CtaBand({
  title = "Your next step starts here.",
  text = "Talk to the team and find out how to get started.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <div>
          <p className="eyebrow">LET'S GET MOVING</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <WhatsAppLink
          className="button button-orange"
          message="Hello Afro Stanley's Gym, I'd like to know how to get started."
        >
          Start a conversation <ArrowUpRight size={16} />
        </WhatsAppLink>
      </div>
    </section>
  );
}
