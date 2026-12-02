import type { Metadata } from "next";
import Image from "next/image";
import styles from "./WhyUs.module.css";

export const metadata: Metadata = {
  title: "Why Should You Choose Us | Afro Stanley's Gym",
};

const leftFeatures = [
  {
    title: "Qualified Trainers",
    text: "Train with certified professionals who guide your form, pace, and progress from day one.",
  },
  {
    title: "Personal Trainers",
    text: "Get one-on-one coaching tailored around your fitness level, schedule, and personal goals.",
  },
];

const rightFeatures = [
  {
    title: "Flexible Time",
    text: "Build a consistent workout routine that fits smoothly around your work and daily life.",
  },
  {
    title: "24/7 Open",
    text: "Step into the gym whenever motivation strikes with round-the-clock access to the floor.",
  },
];

export default function WhyUs() {
  return (
    <section className="why-choose-section section-pad">
      <div className="why-outer-ring" aria-hidden="true" />

      <div className="wrap why-choose-container">
        <header className="why-choose-header">
          <p className="eyebrow">WHY AFRO STANLEY&apos;S</p>
          <h2>
            More than a <em>workout.</em>
          </h2>
          <div className="why-title-bar" aria-hidden="true" />
          <p className="why-welcome-text">
            A welcoming gym experience starts with the right environment.
            Discover the space, train with dedicated coaches, and find a way to
            begin that feels right for you.
          </p>
        </header>

        <div className="why-choose-grid">
          <div className="why-cards-col">
            <article className="why-feature-card">
              <h3>Qualified Trainers</h3>
              <p>
                Train with certified professionals who guide your form, pace,
                and progress from day one.
              </p>
            </article>

            <article className="why-feature-card">
              <h3>Personal Trainers</h3>
              <p>
                Get one-on-one coaching tailored around your fitness level,
                schedule, and personal goals.
              </p>
            </article>
          </div>

          <div className="why-center-visual">
            <div className="why-inner-circle" aria-hidden="true" />
            <img
              src="/images/gym/whychoose.png"
              alt="Athlete training at Afro Stanley's Gym"
              className="why-athlete-img"
            />
          </div>

          <div className="why-cards-col">
            <article className="why-feature-card">
              <h3>Flexible Time</h3>
              <p>
                Build a consistent workout routine that fits smoothly around
                your work and daily life.
              </p>
            </article>

            <article className="why-feature-card">
              <h3>24/7 Open</h3>
              <p>
                Step into the gym whenever motivation strikes with
                round-the-clock access to the floor.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
