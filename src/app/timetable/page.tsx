"use client";

import { useMemo, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import { timetableSchedule } from "@/lib/site";
import {
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  UserCheck,
} from "lucide-react";

const TYPE_ICONS = {
  strength: Dumbbell,
  hiit: Flame,
  core: HeartPulse,
  group: Sparkles,
  coaching: UserCheck,
} as const;

type SessionType = keyof typeof TYPE_ICONS;

type SessionItem = {
  time: string;
  title: string;
  coach?: string;
  zone?: string;
  type?: string;
};

type TimetableScheduleMap = Record<string, SessionItem[]>;

const scheduleByDay = timetableSchedule as TimetableScheduleMap;
const DAYS = Object.keys(scheduleByDay);

export default function Timetable() {
  const [selectedMobileDay, setSelectedMobileDay] = useState<string>(
    DAYS[0] || "Monday",
  );

  // Group sessions by time slot across all days so the desktop matrix aligns rows cleanly
  const { timeSlots, gridMap } = useMemo(() => {
    const slotsSet = new Set<string>();
    const map: Record<string, SessionItem[]> = {};

    DAYS.forEach((day) => {
      const daySessions: SessionItem[] = scheduleByDay[day] || [];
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

  const mobileSessions: SessionItem[] = scheduleByDay[selectedMobileDay] || [];

  return (
    <>
      <PageHero
        eyebrow="PLAN YOUR WEEK"
        title="Make time to move."
        text="Explore our structured weekly training schedule and reserve your spot directly with the coaching team."
        image="/images/gym/scene-05.jpg"
      />

      <section className="section-pad">
        <div className="wrap">
          <SectionHeading
            eyebrow="OUR CLASS"
            title="Training Classes Schedule"
            text="Browse weekly training blocks across time slots and days, or tap a session to reserve your spot on WhatsApp."
          />

          {/* MOBILE VIEW (< 768px): Day selector pills + clean stacked cards */}
          <div className="schedule-mobile-only">
            <div
              className="schedule-day-pills"
              role="tablist"
              aria-label="Select day of the week"
            >
              {DAYS.map((day) => {
                const isActive = selectedMobileDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedMobileDay(day)}
                    className={`schedule-day-pill ${isActive ? "is-active" : ""}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="schedule-mobile-list">
              {mobileSessions.length === 0 ? (
                <div className="schedule-empty-mobile">
                  No scheduled classes for {selectedMobileDay}.
                </div>
              ) : (
                mobileSessions.map((session) => {
                  const Icon =
                    (session.type && TYPE_ICONS[session.type as SessionType]) ||
                    Dumbbell;
                  return (
                    <article
                      key={`${selectedMobileDay}-${session.time}-${session.title}`}
                      className="schedule-mobile-card"
                    >
                      <div className="schedule-mobile-top">
                        <span className="schedule-mobile-time">
                          <Clock size={15} />
                          {session.time}
                        </span>
                        <span
                          className="schedule-mobile-icon"
                          aria-hidden="true"
                        >
                          <Icon size={16} />
                        </span>
                      </div>

                      <h3 className="schedule-class-title">{session.title}</h3>
                      <p className="schedule-class-meta">
                        {session.coach}
                        {session.zone ? ` • ${session.zone}` : ""}
                      </p>

                      <WhatsAppLink
                        className="schedule-book-link"
                        message={`Hello Afro Stanley's Gym, I'd like to book ${session.title} on ${selectedMobileDay} at ${session.time}.`}
                      >
                        Book {selectedMobileDay} slot
                      </WhatsAppLink>
                    </article>
                  );
                })
              )}
            </div>
          </div>

          {/* DESKTOP / TABLET VIEW (>= 768px): Full Time x Day matrix */}
          <div className="schedule-desktop-only">
            <div className="schedule-table-scroll">
              <table className="schedule-matrix">
                <thead>
                  <tr>
                    <th scope="col" className="schedule-th-time">
                      Time
                    </th>
                    {DAYS.map((day) => (
                      <th key={day} scope="col" className="schedule-th-day">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((slot) => (
                    <tr key={slot}>
                      <th scope="row" className="schedule-td-time">
                        {slot}
                      </th>
                      {DAYS.map((day) => {
                        const cellSessions: SessionItem[] =
                          gridMap[`${slot}__${day}`] || [];
                        return (
                          <td
                            key={`${slot}-${day}`}
                            className="schedule-td-cell"
                          >
                            {cellSessions.length > 0 ? (
                              <div className="schedule-cell-stack">
                                {cellSessions.map((session) => (
                                  <div
                                    key={`${day}-${session.time}-${session.title}`}
                                    className="schedule-slot-item"
                                  >
                                    <div className="schedule-class-title">
                                      {session.title}
                                    </div>
                                    <div className="schedule-class-meta">
                                      {session.coach}
                                    </div>
                                    <WhatsAppLink
                                      className="schedule-inline-book"
                                      message={`Hello Afro Stanley's Gym, I'd like to book ${session.title} on ${day} at ${session.time}.`}
                                    >
                                      Book slot
                                    </WhatsAppLink>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <span
                                className="schedule-empty-dash"
                                aria-hidden="true"
                              >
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
          </div>

          <p className="micro-note">
            Weekly schedule maintained directly by Afro Stanley&apos;s Gym
            management.
          </p>
        </div>
      </section>

      <style jsx>{`
        .schedule-desktop-only {
          display: none;
        }

        .schedule-mobile-only {
          display: block;
          margin-top: 28px;
        }

        .schedule-day-pills {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 18px;
          scrollbar-width: none;
        }

        .schedule-day-pills::-webkit-scrollbar {
          display: none;
        }

        .schedule-day-pill {
          flex: 0 0 auto;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1px solid #cfd7ce;
          background: #ffffff;
          color: #101410;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition:
            background-color 0.15s ease,
            color 0.15s ease,
            border-color 0.15s ease;
        }

        .schedule-day-pill.is-active {
          background: #ef3219;
          border-color: #ef3219;
          color: #ffffff;
        }

        .schedule-mobile-list {
          display: grid;
          gap: 12px;
        }

        .schedule-mobile-card {
          background: #141414;
          color: #ffffff;
          border: 1px solid #262626;
          padding: 18px;
        }

        .schedule-mobile-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .schedule-mobile-time {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          color: #ff5a44;
        }

        .schedule-mobile-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #232323;
          color: #ef3219;
          display: grid;
          place-items: center;
        }

        .schedule-empty-mobile {
          background: #141414;
          color: #b8b8b8;
          padding: 24px;
          text-align: center;
          font-size: 14px;
        }

        .schedule-class-title {
          font-family: var(--font-display, inherit);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.25;
        }

        .schedule-class-meta {
          font-size: 12px;
          color: #b5b5b5;
          margin-top: 4px;
          line-height: 1.35;
        }

        .schedule-book-link {
          display: inline-block;
          margin-top: 12px;
          font-size: 12px;
          font-weight: 700;
          color: #ff6b57;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        @media (min-width: 768px) {
          .schedule-mobile-only {
            display: none;
          }

          .schedule-desktop-only {
            display: block;
            margin-top: 32px;
          }

          .schedule-table-scroll {
            width: 100%;
            overflow-x: auto;
            border: 1px solid #2b2b2b;
            background: #141414;
          }

          .schedule-matrix {
            width: 100%;
            min-width: 780px;
            border-collapse: collapse;
            table-layout: fixed;
          }

          .schedule-matrix th,
          .schedule-matrix td {
            border: 1px solid #2a2a2a;
            text-align: center;
            vertical-align: middle;
          }

          .schedule-matrix thead th {
            background: #ef3219;
            color: #ffffff;
            border-color: #d92b14;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.03em;
            padding: 14px 8px;
          }

          .schedule-th-time {
            width: 115px;
          }

          .schedule-td-time {
            background: #181818;
            color: #d8d8d8;
            font-size: 12px;
            font-weight: 600;
            padding: 18px 10px;
            white-space: nowrap;
          }

          .schedule-td-cell {
            background: #121212;
            color: #ffffff;
            padding: 14px 8px;
            min-height: 86px;
          }

          .schedule-cell-stack {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .schedule-slot-item {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .schedule-inline-book {
            margin-top: 6px;
            font-size: 11px;
            font-weight: 600;
            color: #ff6b57;
            opacity: 0.9;
            text-decoration: none;
          }

          .schedule-inline-book:hover {
            text-decoration: underline;
          }

          .schedule-empty-dash {
            color: #3a3a3a;
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
}
