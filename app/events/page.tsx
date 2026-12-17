import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EventCard from "@/app/components/events/EventCard";
import {
  AwardsAndLogisticsSection,
  ClubMappingSection,
  ScheduleSection,
} from "@/app/components/events/FestivalInfoSections";
import { collegeEvents, festivalOverview } from "@/data/events";

export const metadata: Metadata = {
  title: "Events | HORIZON 2027 — BCREC Tech Fest",
  description:
    "Explore all 14 college-level competitions, club mappings, and the two-day schedule for HORIZON 2K27 at Dr. B. C. Roy Engineering College, Durgapur (25–26 February 2027).",
};

export default function EventsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-neutral-900">
      {/* Subtle Grid Pattern matching existing site */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.45] [background-image:linear-gradient(to_right,#fcd34d_1px,transparent_1px),linear-gradient(to_bottom,#fcd34d_1px,transparent_1px)] [background-size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_90%)]"
      />

      <div className="relative z-10 pt-28 sm:pt-32">
        {/* Page Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-4 sm:px-10 md:px-16">
          <div className="mb-6 flex flex-wrap items-center justify-end gap-3">
            <Link
              href="/school-events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-yellow px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-secondary hover:text-white"
            >
              View School Level Events (Horizon Junior 27)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            {festivalOverview.institution}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-black text-5xl leading-[0.95] tracking-tight text-primary sm:text-6xl md:text-7xl">
              COLLEGE <span className="text-secondary">EVENTS</span>
            </h1>
            <span className="bg-yellow px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-amber sm:text-sm">
              14 Competitions
            </span>
          </div>

          <p className="mt-3 font-mono text-sm font-bold uppercase tracking-[0.2em] text-amber sm:text-base">
            {festivalOverview.dates} • {festivalOverview.hours} •{" "}
            {festivalOverview.tagline}
          </p>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-neutral-800 sm:text-lg">
            {festivalOverview.description}
          </p>

          {/* Festival at a Glance */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {festivalOverview.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#e8dfd2] bg-white p-4 shadow-sm"
              >
                <p className="font-black text-3xl text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Section Jump Links */}
          <nav
            aria-label="Events Page Sections"
            className="mt-8 flex flex-wrap gap-2.5 border-y border-[#e8dfd2] py-4"
          >
            <a
              href="#competitions"
              className="rounded-full bg-primary px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-yellow transition hover:bg-secondary hover:text-white"
            >
              14 Competitions
            </a>
            <Link
              href="/register"
              className="rounded-full bg-secondary px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-primary hover:text-yellow"
            >
              Registration &amp; Fees
            </Link>
            <a
              href="#club-mapping"
              className="rounded-full border border-primary/25 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition hover:border-secondary hover:text-secondary"
            >
              Club Mapping
            </a>
            <a
              href="#schedule"
              className="rounded-full border border-primary/25 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition hover:border-secondary hover:text-secondary"
            >
              2-Day Schedule
            </a>
            <a
              href="#awards"
              className="rounded-full border border-primary/25 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition hover:border-secondary hover:text-secondary"
            >
              Awards &amp; Logistics
            </a>
          </nav>
        </section>

        {/* College-Level Competitions */}
        <section
          id="competitions"
          className="mx-auto max-w-7xl px-5 py-6 sm:px-10 md:px-16"
        >
          <div className="mb-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
              Event List &amp; Descriptions
            </p>
            <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
              COLLEGE-LEVEL{" "}
              <span className="text-secondary">COMPETITIONS.</span>
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-700 sm:text-base">
              {festivalOverview.collegeSectionIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
            {collegeEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <ClubMappingSection />
        <ScheduleSection />
        <AwardsAndLogisticsSection focus="college" />
      </div>
    </div>
  );
}
