import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { services } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Services & training" };
export default function Services(){return <><PageHero eyebrow="WAYS TO MOVE" title="Find the movement that feels like yours." text="Explore training and movement options, then speak with the team about current availability." image="/images/gym/scene-03.jpg"/><section className="section-pad"><div className="wrap"><SectionHeading eyebrow="EXPLORE YOUR OPTIONS" title="Different ways to move." text="Open a card to explore an activity and ask the team whether it is currently available."/><div className="service-cards-grid">{services.map((s,i)=><Reveal key={s.title} delay={i*.05}><details className="service-detail-card"><summary><div className="service-detail-image"><Image src={s.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="cover-image"/></div><div className="service-detail-title"><span>{s.category}</span><h2>{s.title}</h2><b aria-hidden="true">+</b></div></summary><div className="service-detail-copy"><p>{s.description}</p><WhatsAppLink className="text-link" message={`Hello Afro Stanley's Gym, please share details about ${s.title} and its current availability.`}>Ask about this activity <ArrowUpRight size={16}/></WhatsAppLink></div></details></Reveal>)}</div></div></section><section className="dark-callout"><div className="wrap"><p className="eyebrow">NOT SURE WHERE TO BEGIN?</p><h2>Let's find your <em>starting point.</em></h2><WhatsAppLink className="button button-orange" message="Hello Afro Stanley's Gym, I'd like help choosing a training option.">Ask the team <ArrowUpRight size={16}/></WhatsAppLink></div></section></>}
