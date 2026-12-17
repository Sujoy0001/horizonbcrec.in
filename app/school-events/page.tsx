import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EventCard from "@/app/components/events/EventCard";
import {
  AwardsAndLogisticsSection,
  ScheduleSection,
} from "@/app/components/events/FestivalInfoSections";
import { festivalOverview, schoolEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "School Level Events | HORIZON JUNIOR 27 — BCREC Tech Fest",
  description:
    "Explore HORIZON JUNIOR 27 school-level competitions (Classes VIII–XII): Poster Presentation, Model Presentation, and School Science & Technology Quiz on 26 February 2027.",
};

export default function SchoolEventsPage() {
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
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-yellow px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-secondary hover:text-white"
            >
              View College Events (14 Competitions)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            {festivalOverview.institution}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-black text-5xl leading-[0.95] tracking-tight text-primary sm:text-6xl md:text-7xl">
              SCHOOL LEVEL <span className="text-secondary">EVENTS</span>
            </h1>
            <span className="bg-yellow px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-amber sm:text-sm">
              {festivalOverview.schoolSectionTitle}
            </span>
          </div>

          <p className="mt-3 font-mono text-sm font-bold uppercase tracking-[0.2em] text-amber sm:text-base">
            Day 2 • 26 February 2027 • 9:30 AM – 2:30 PM • Classes VIII–XII
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-800 sm:text-lg">
            {festivalOverview.schoolSectionIntro}
          </p>

          {/* Quick highlights */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e8dfd2] bg-white p-4 shadow-sm">
              <p className="font-black text-3xl text-primary sm:text-4xl">03</p>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
                Dedicated School Events
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8dfd2] bg-white p-4 shadow-sm">
              <p className="font-black text-3xl text-primary sm:text-4xl">
                VIII–XII
              </p>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
                Eligible Classes
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8dfd2] bg-white p-4 shadow-sm">
              <p className="font-black text-3xl text-primary sm:text-4xl">
                26 FEB
              </p>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
                Day 2 • 9:30 AM – 2:30 PM
              </p>
            </div>
          </div>
        </section>

        {/* School Events List */}
        <section
          id="school-competitions"
          className="mx-auto max-w-7xl px-5 py-6 sm:px-10 md:px-16"
        >
          <div className="mb-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
              {festivalOverview.schoolSectionTitle}
            </p>
            <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
              SCHOOL <span className="text-secondary">COMPETITIONS.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7">
            {schoolEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <ScheduleSection schoolOnly />
        <AwardsAndLogisticsSection focus="school" />
      </div>
    </div>
  );
}
