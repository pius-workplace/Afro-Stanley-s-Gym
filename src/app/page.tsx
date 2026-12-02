"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HeartHandshake, Quote, Star, Trophy, UserRound } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import {
  plans,
  services,
  site,
  testimonialsList,
  timetableSchedule,
  transformations,
} from "@/lib/site";

const headlines = [
  {
    line: "Find your strength.",
    sub: "A welcoming place to move, build confidence and make training part of your life.",
  },
  {
    line: "Move at your pace.",
    sub: "Start where you are, discover what feels right and keep showing up.",
  },
  {
    line: "Stronger together.",
    sub: "Make room for movement, good energy and a routine that belongs to you.",
  },
];

const gymImages = [
  {
    src: "/images/gym/scene-01.jpg",
    alt: "Training space at Afro Stanley's Gym",
  },
  {
    src: "/images/gym/scene-02.jpg",
    alt: "Member exercising at Afro Stanley's Gym",
  },
  { src: "/images/gym/scene-03.jpg", alt: "Strength exercise inside the gym" },
  { src: "/images/gym/scene-06.jpg", alt: "Group floor workout at the gym" },
];

const ways = [
  {
    title: "Strength training",
    description:
      "Explore strength-focused sessions and ask the team about the equipment and guidance available.",
    image: "/images/gym/scene-03.jpg",
  },
  {
    title: "Group movement",
    description:
      "Move alongside others in a shared workout environment. Ask which group sessions are currently running.",
    image: "/images/gym/scene-06.jpg",
  },
  {
    title: "Fitness conditioning",
    description:
      "Build a routine around movement and conditioning at a pace that feels right for you.",
    image: "/images/gym/scene-04.jpg",
  },
  {
    title: "Guided workouts",
    description:
      "Talk with the team about getting started and choosing a workout approach.",
    image: "/images/gym/scene-02.jpg",
  },
  {
    title: "Floor workouts",
    description:
      "Explore bodyweight and mat-based movement options shown in the gym's training space.",
    image: "/images/gym/scene-05.jpg",
  },
  {
    title: "Your first session",
    description:
      "New to the gym? Send a message and ask what to bring and how to get started.",
    image: "/images/gym/scene-01.jpg",
  },
];

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [activeMobileDay, setActiveMobileDay] = useState("Monday");
  const reduce = useReducedMotion();

  const { timeSlots, gridMap } = useMemo(() => {
    const slotsSet = new Set<string>();
    const map: Record<string, typeof timetableSchedule.Monday> = {};

    DAYS.forEach((day) => {
      const daySessions = timetableSchedule[day] || [];
      daySessions.forEach((session) => {
        slotsSet.add(session.time);
        const key = `${session.time}__${day}`;
        if (!map[key]) {
          map[key] = [];
        }
        map[key].push(session);
      });
    });

    const orderedSlots = Array.from(slotsSet).sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true }),
    );

    return { timeSlots: orderedSlots, gridMap: map };
  }, []);

  const mobileSessions = timetableSchedule[activeMobileDay] || [];

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(
      () => setActive((v) => (v + 1) % headlines.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <>
      <section className="home-hero" aria-label="Welcome to Afro Stanley's Gym">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/gym/scene-01.jpg"
          preload="metadata"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="wrap hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              WELCOME TO AFRO STANLEY&apos;S GYM
            </p>
            <div className="hero-rotator" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -20 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1>{headlines[active].line}</h1>
                  <p className="hero-sub">{headlines[active].sub}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hero-actions">
              <WhatsAppLink
              
                className="button button-orange"
                message="Hello Afro Stanley's Gym, I'd like to find out how to get started."
                showIcon={false}
              >
                <UserRound size={22} /> Talk to our team
              </WhatsAppLink>
              <Link className="button button-ghost" href="/services">
                Explore ways to move
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="intro-section section-pad home-about-editorial"
        id="welcome"
      >
        <div className="wrap">
          <div className="home-about-grid">
            <Reveal className="home-about-col">
              <p className="eyebrow">WELCOME TO AFRO STANLEY&apos;S</p>
              <h2 className="home-about-heading">
                A Space for <em>Real Movement</em>
              </h2>
              <p className="home-about-copy">
                Your fitness journey should feel like it belongs to you. Step
                into Afro Stanley&apos;s Gym, meet the space and discover a
                welcoming environment for movement and training.
              </p>

              <div className="home-about-stats">
                <div>
                  <strong>Utawala</strong>
                  <span>Eastern Bypass hub</span>
                </div>
                <div>
                  <strong>Daily</strong>
                  <span>Structured sessions</span>
                </div>
                <div>
                  <strong>All Levels</strong>
                  <span>Beginner to athlete</span>
                </div>
                <div>
                  <strong>Direct</strong>
                  <span>Coach guidance</span>
                </div>
              </div>

              <Link className="button button-dark button-small" href="/about">
                Get to know the gym
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="home-about-col">
              <div className="home-about-stack">
                <div className="home-about-subimg">
                  <Image
                    src={gymImages[0].src}
                    alt={gymImages[0].alt}
                    fill
                    className="cover-image"
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
                <div className="home-about-mainimg">
                  <Image
                    src={gymImages[1].src}
                    alt={gymImages[1].alt}
                    fill
                    className="cover-image"
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className="home-about-badge" aria-hidden="true">
                    REAL MOMENTS. REAL MOVEMENT.
                  </div>
                </div>
                <div className="home-about-subimg">
                  <Image
                    src={gymImages[3].src}
                    alt={gymImages[3].alt}
                    fill
                    className="cover-image"
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="home-about-col">
              <h3 className="home-about-side-title">
                Find Your Space in Utawala, Built Around Consistency
              </h3>
              <p className="home-about-copy">
                Located at{" "}
                {site?.location ||
                  "Utawala Complex, Eastern Bypass, Nairobi, Kenya"}
                , whether you&apos;re returning to a routine or taking your
                first step, we&apos;re happy to help you find out where to
                begin.
              </p>
              <ul className="home-about-checks">
                <li>Welcoming floor for strength &amp; conditioning</li>
                <li>Supportive coaches focused on form</li>
                <li>Flexible training that fits everyday life</li>
              </ul>
              <Link className="text-link" href="/about">
                Read more about the gym
              </Link>
            </Reveal>
          </div>
        </div>

        <style jsx>{`
          .home-about-editorial {
            background: #f6f7f5;
          }

          .home-about-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 32px;
            align-items: center;
          }

          .home-about-heading {
            font-size: clamp(30px, 3.8vw, 42px);
            line-height: 1.08;
            margin: 8px 0 12px;
          }

          .home-about-copy {
            font-size: 14px;
            line-height: 1.65;
            color: #4a574d;
            margin: 0 0 20px;
          }

          .home-about-stats {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px 18px;
            margin-bottom: 22px;
          }

          .home-about-stats strong {
            display: block;
            font-family: var(--font-display, inherit);
            font-size: 22px;
            color: #104c2a;
            line-height: 1.1;
          }

          .home-about-stats span {
            font-size: 12px;
            color: #536056;
          }

          .home-about-stack {
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 380px;
            margin: 0 auto;
          }

          .home-about-subimg {
            position: relative;
            height: 104px;
            width: 78%;
            margin: 0 auto;
            border-radius: 12px;
            overflow: hidden;
          }

          .home-about-mainimg {
            position: relative;
            height: 184px;
            width: 100%;
            border-radius: 14px;
            overflow: hidden;
          }

          .home-about-badge {
            position: absolute;
            right: 10px;
            bottom: 10px;
            background: #14532d;
            color: #ffffff;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 0.04em;
            padding: 7px 10px;
            border-radius: 8px;
          }

          .home-about-side-title {
            font-size: clamp(22px, 2.5vw, 30px);
            line-height: 1.15;
            margin: 0 0 12px;
          }

          .home-about-checks {
            list-style: none;
            padding: 0;
            margin: 0 0 18px;
            display: grid;
            gap: 8px;
          }

          .home-about-checks li {
            font-size: 13px;
            font-weight: 600;
            color: #1a241d;
          }

          @media (min-width: 960px) {
            .home-about-grid {
              grid-template-columns: 1fr 1.05fr 1fr;
              gap: 30px;
            }
          }
        `}</style>
      </section>

      <section className="services-section section-pad">
        <div className="wrap">
          <div className="split-heading">
            <SectionHeading
              eyebrow="WAYS TO MOVE"
              title="Find what moves you."
              text="Explore a few ways to get active in the gym. Open a card to learn more, then ask the team what is currently available."
            />
            <Link href="/services" className="button button-dark button-small">
              All services
            </Link>
          </div>
          <div className="ways-grid">
            {ways.map((way, i) => (
              <Reveal key={way.title} delay={i * 0.06}>
                <details className="way-card">
                  <summary>
                    <div className="way-card-image">
                      <Image
                        src={way.image}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 100vw, 33vw"
                      />
                    </div>
                    <div className="way-card-title">
                      <span>{way.title}</span>
                      <b aria-hidden="true">+</b>
                    </div>
                  </summary>
                  <div className="way-card-details">
                    <p>{way.description}</p>
                    <WhatsAppLink
                      className="text-link"
                      message={`Hello Afro Stanley's Gym, please tell me more about ${way.title.toLowerCase()} and current availability.`}
                    >
                      Ask about this
                    </WhatsAppLink>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-section section-pad home-capsule-membership">
        <div className="wrap">
          <div className="split-heading">
            <SectionHeading
              light
              eyebrow="MAKE IT YOURS"
              title="Choose your way in."
              text="Ask the team about current membership options, rates and what each package includes. We'll help you find a good fit."
            />
            <Link
              href="/membership"
              className="button button-orange button-small"
            >
              View full membership
            </Link>
          </div>

          <div className="home-capsule-grid">
            {plans.map((plan, i) => {
              const cardImg =
                gymImages[i % gymImages.length]?.src ||
                "/images/gym/scene-02.jpg";
              const lines = [
                plan.note || "Flexible access option",
                plan.detail || "Tailored floor & training support",
                "Rates confirmed directly by gym",
              ];

              return (
                <Reveal key={plan.name} delay={i * 0.07}>
                  <article
                    className={`home-capsule-card ${plan.featured ? "is-featured" : ""}`}
                  >
                    <div className="home-capsule-photo">
                      <Image
                        src={cardImg}
                        alt={plan.name}
                        fill
                        className="cover-image"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>

                    <h3 className="home-capsule-title">{plan.name}</h3>

                    <ul className="home-capsule-list">
                      {lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>

                    <WhatsAppLink
                      className="home-capsule-cta"
                      message={`Hello Afro Stanley's Gym, please share the current rates and details for ${plan.name}.`}
                    >
                      Ask about membership
                    </WhatsAppLink>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="micro-note home-capsule-note">
            Rates and package availability are confirmed directly by the gym.
          </p>
        </div>

        <style jsx>{`
          .home-capsule-membership {
            background: radial-gradient(circle at top, #192b1f 0%, #0d1610 72%);
            color: #ffffff;
          }

          .home-capsule-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 28px;
          }

          .home-capsule-card {
            background: linear-gradient(
              180deg,
              rgba(25, 38, 29, 0.92) 0%,
              rgba(16, 26, 19, 0.96) 100%
            );
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 999px 999px 180px 180px;
            padding: 16px 18px 28px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .home-capsule-card.is-featured {
            border-color: #ef3219;
          }

          .home-capsule-photo {
            position: relative;
            width: 100%;
            max-width: 190px;
            aspect-ratio: 1 / 1;
            border-radius: 999px;
            overflow: hidden;
            margin-bottom: 14px;
            border: 2px solid rgba(255, 255, 255, 0.18);
          }

          .home-capsule-title {
            font-family: var(--font-display, inherit);
            font-size: 18px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin: 0 0 12px;
            color: #ffffff;
          }

          .home-capsule-list {
            list-style: none;
            padding: 0;
            margin: 0 0 18px;
            width: 100%;
            max-width: 210px;
          }

          .home-capsule-list li {
            font-size: 12px;
            color: #d6e0d8;
            padding: 7px 4px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
            line-height: 1.3;
          }

          .home-capsule-list li:last-child {
            border-bottom: none;
          }

          .home-capsule-cta {
            margin-top: auto;
            display: inline-block;
            background: #ef3219;
            color: #ffffff;
            border: 1px solid #ff5739;
            padding: 8px 16px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            text-decoration: none;
          }

          .home-capsule-note {
            color: #c9d4cb;
          }

          @media (min-width: 640px) {
            .home-capsule-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (min-width: 1080px) {
            .home-capsule-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }
        `}</style>
      </section>

      <section className="why-choose-section section-pad">
        <div className="why-outer-ring" aria-hidden="true" />

        <div className="wrap why-choose-container">
          <div className="why-choose-header">
            <p className="eyebrow">WHY AFRO STANLEY&apos;S</p>
            <h2>
              More than a <em>workout.</em>
            </h2>
            <div className="why-title-bar" />
            <p className="why-welcome-text">
              A welcoming gym experience starts with the right environment.
              Discover the space, train with dedicated coaches, and find a way
              to begin that feels right for you.
            </p>
          </div>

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

      <section className="weekly-preview section-pad">
        <div className="wrap">
          <div className="split-heading">
            <SectionHeading
              eyebrow="PLAN YOUR WEEK"
              title="Make time to move."
              text="Explore the weekly training rhythm and message the team to reserve your spot."
            />
            <Link href="/timetable" className="button button-dark button-small">
              View weekly guide
            </Link>
          </div>

          <div className="preview-mobile-only">
            <div
              className="preview-day-tabs"
              role="tablist"
              aria-label="Preview schedule by day"
            >
              {DAYS.map((day) => {
                const isActive = activeMobileDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMobileDay(day)}
                    className={`preview-day-tab ${isActive ? "is-active" : ""}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="preview-mobile-cards">
              {mobileSessions.length === 0 ? (
                <div className="preview-empty-card">
                  No classes scheduled for {activeMobileDay}.
                </div>
              ) : (
                mobileSessions.map((session) => (
                  <div
                    key={`${activeMobileDay}-${session.time}-${session.title}`}
                    className="preview-mobile-slot"
                  >
                    <div className="preview-slot-time">{session.time}</div>
                    <div className="preview-slot-title">{session.title}</div>
                    <div className="preview-slot-coach">
                      {session.coach}
                      {session.zone ? ` • ${session.zone}` : ""}
                    </div>
                    <WhatsAppLink
                      className="preview-slot-cta"
                      message={`Hello Afro Stanley's Gym, what sessions are available on ${activeMobileDay} at ${session.time}?`}
                    >
                      Check availability
                    </WhatsAppLink>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="preview-desktop-only">
            <div className="preview-table-wrap">
              <table className="preview-matrix">
                <thead>
                  <tr>
                    <th scope="col" className="preview-th-time">
                      Time
                    </th>
                    {DAYS.map((day) => (
                      <th key={day} scope="col" className="preview-th-day">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((slot) => (
                    <tr key={slot}>
                      <th scope="row" className="preview-td-time">
                        {slot}
                      </th>
                      {DAYS.map((day) => {
                        const cellSessions = gridMap[`${slot}__${day}`] || [];
                        return (
                          <td
                            key={`${slot}-${day}`}
                            className="preview-td-cell"
                          >
                            {cellSessions.length > 0 ? (
                              <div className="preview-cell-items">
                                {cellSessions.map((session) => (
                                  <div
                                    key={`${day}-${session.time}-${session.title}`}
                                    className="preview-cell-entry"
                                  >
                                    <div className="preview-slot-title">
                                      {session.title}
                                    </div>
                                    <div className="preview-slot-coach">
                                      {session.coach}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <span className="preview-dash" aria-hidden="true">
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="preview-footer-row">
              <span className="preview-footer-note">
                Full session details and direct slot booking on the weekly
                schedule.
              </span>
              <Link href="/timetable" className="preview-footer-link">
                Open full timetable →
              </Link>
            </div>
          </div>
        </div>

        <style jsx>{`
          .preview-desktop-only {
            display: none;
          }

          .preview-mobile-only {
            display: block;
            margin-top: 24px;
          }

          .preview-day-tabs {
            display: flex;
            gap: 8px;
            overflow-x: auto;
            padding-bottom: 8px;
            margin-bottom: 14px;
            scrollbar-width: none;
          }

          .preview-day-tabs::-webkit-scrollbar {
            display: none;
          }

          .preview-day-tab {
            flex: 0 0 auto;
            padding: 8px 14px;
            border-radius: 999px;
            border: 1px solid #cfd7ce;
            background: #ffffff;
            color: #101410;
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
          }

          .preview-day-tab.is-active {
            background: #ef3219;
            border-color: #ef3219;
            color: #ffffff;
          }

          .preview-mobile-cards {
            display: grid;
            gap: 10px;
          }

          .preview-mobile-slot,
          .preview-empty-card {
            background: #141414;
            color: #ffffff;
            border: 1px solid #262626;
            padding: 16px;
          }

          .preview-empty-card {
            color: #b5b5b5;
            font-size: 13px;
            text-align: center;
          }

          .preview-slot-time {
            font-size: 12px;
            font-weight: 700;
            color: #ff5a44;
            margin-bottom: 4px;
          }

          .preview-slot-title {
            font-family: var(--font-display, inherit);
            font-size: 13px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #ffffff;
            line-height: 1.25;
          }

          .preview-slot-coach {
            font-size: 12px;
            color: #b5b5b5;
            margin-top: 3px;
            line-height: 1.3;
          }

          .preview-slot-cta {
            display: inline-block;
            margin-top: 10px;
            font-size: 12px;
            font-weight: 700;
            color: #ff6b57;
            text-decoration: underline;
            text-underline-offset: 3px;
          }

          @media (min-width: 768px) {
            .preview-mobile-only {
              display: none;
            }

            .preview-desktop-only {
              display: block;
              margin-top: 28px;
            }

            .preview-table-wrap {
              width: 100%;
              overflow-x: auto;
              border: 1px solid #2b2b2b;
              background: #141414;
            }

            .preview-matrix {
              width: 100%;
              min-width: 760px;
              border-collapse: collapse;
              table-layout: fixed;
            }

            .preview-matrix th,
            .preview-matrix td {
              border: 1px solid #2a2a2a;
              text-align: center;
              vertical-align: middle;
            }

            .preview-matrix thead th {
              background: #ef3219;
              color: #ffffff;
              border-color: #d92b14;
              font-size: 12px;
              font-weight: 700;
              letter-spacing: 0.03em;
              padding: 12px 6px;
            }

            .preview-th-time {
              width: 110px;
            }

            .preview-td-time {
              background: #181818;
              color: #d8d8d8;
              font-size: 12px;
              font-weight: 600;
              padding: 14px 8px;
              white-space: nowrap;
            }

            .preview-td-cell {
              background: #121212;
              color: #ffffff;
              padding: 12px 6px;
            }

            .preview-cell-items {
              display: flex;
              flex-direction: column;
              gap: 8px;
            }

            .preview-dash {
              color: #3a3a3a;
              font-size: 13px;
            }

            .preview-footer-row {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
              margin-top: 12px;
              font-size: 13px;
            }

            .preview-footer-note {
              color: #536056;
            }

            .preview-footer-link {
              font-weight: 700;
              color: #ef3219;
              text-decoration: none;
            }

            .preview-footer-link:hover {
              text-decoration: underline;
            }
          }
        `}</style>
      </section>

      <section className="section-pad">
        <div className="wrap">
          <SectionHeading
            eyebrow="MEMBER STORIES"
            title="Every member has a story."
            text="Consistent training, supportive coaching, and a community that celebrates every milestone."
          />
          <div className="service-cards-grid" style={{ marginTop: "40px" }}>
            {testimonialsList.map((item) => (
              <article
                key={item.name}
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  padding: "28px",
                  border: "1px solid #dfe5dc",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "#eaf0e9",
                        color: "#104c2a",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Quote size={20} />
                    </span>
                    <div
                      style={{ display: "flex", gap: "3px", color: "#f59e0b" }}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} size={16} fill="#f59e0b" />
                      ))}
                    </div>
                  </div>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#1d261f",
                      lineHeight: 1.75,
                      margin: 0,
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    borderTop: "1px solid #ecefe9",
                    paddingTop: "16px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="cover-image"
                    />
                  </div>
                  <div>
                    <strong
                      style={{
                        display: "block",
                        fontSize: "15px",
                        color: "#101410",
                      }}
                    >
                      {item.name}
                    </strong>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#104c2a",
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
        style={{ background: "#101a13", color: "#fff" }}
      >
        <div className="wrap">
          <SectionHeading
            light
            eyebrow="PROGRESS HIGHLIGHTS"
            title="Results built through consistency."
            text="Milestones achieved through structured training and dedicated coaching."
          />
          <div className="service-cards-grid" style={{ marginTop: "40px" }}>
            {transformations.map((t) => (
              <article
                key={t.member}
                style={{
                  background: "#19261d",
                  borderRadius: "22px",
                  padding: "22px",
                  border: "1px solid rgba(255,255,255,0.12)",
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
                  <strong
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "24px",
                      textTransform: "uppercase",
                    }}
                  >
                    {t.member}
                  </strong>
                  <span
                    style={{
                      color: "#ff5739",
                      fontWeight: 800,
                      fontSize: "14px",
                    }}
                  >
                    {t.result}
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                    marginBottom: "14px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: "180px",
                      borderRadius: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={t.beforeImage}
                      alt={`${t.member} start`}
                      fill
                      className="cover-image"
                    />
                    <span
                      style={{
                        position: "absolute",
                        bottom: "8px",
                        left: "8px",
                        background: "#101410cc",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "10px",
                        fontWeight: 700,
                      }}
                    >
                      START
                    </span>
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: "180px",
                      borderRadius: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={t.afterImage}
                      alt={`${t.member} progress`}
                      fill
                      className="cover-image"
                    />
                    <span
                      style={{
                        position: "absolute",
                        bottom: "8px",
                        left: "8px",
                        background: "#ef3219",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "10px",
                        fontWeight: 700,
                      }}
                    >
                      PROGRESS
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12px",
                    color: "#c9d4cb",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontWeight: 700,
                      color: "#f2c84b",
                    }}
                  >
                    <Trophy size={14} /> {t.duration}
                  </span>
                  <span>{t.focus}</span>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "36px" }}>
            <WhatsAppLink
              className="button button-orange"
              message="Hello Afro Stanley's Gym, I'd like to start my own transformation journey."
            >
              Start your transformation
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="final-cta parallax-band">
        <div className="final-cta-image">
          <Image
            src={services[4]?.image || "/images/gym/scene-02.jpg"}
            alt="A member training at Afro Stanley's Gym"
            fill
            className="cover-image"
            sizes="100vw"
          />
        </div>
        <div className="final-cta-shade" />
        <div className="wrap final-cta-content">
          <p className="eyebrow">YOUR NEXT STEP STARTS HERE</p>
          <h2>
            Come as you are. <em>Let&apos;s get moving.</em>
          </h2>
          <p>
            Reach out to ask about the gym, current membership options and how
            to get started.
          </p>
          <WhatsAppLink
            className="button button-orange"
            message="Hello Afro Stanley's Gym, I'd like to plan my first visit."
            showIcon={false}
          >
            <HeartHandshake size={18} /> Let&apos;s talk
          </WhatsAppLink>
        </div>
      </section>
    </>
  );
}
