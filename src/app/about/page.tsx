// src/app/about/page.tsx
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/ContentSections";
import AboutEditorial from "@/components/AboutEditorial";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="GET TO KNOW US"
        title="A place to move forward."
        text="A fitness space in Utawala built around movement, consistency and the people who make a community."
        image="/images/gym/scene-03.jpg"
      />
      <AboutEditorial location={site.location} />
      <CtaBand />
    </>
  );
}
