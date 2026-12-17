import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import RegistrationSection from "@/app/components/events/RegistrationSection";
import { festivalOverview, registrationInfo } from "@/data/events";

export const metadata: Metadata = {
  title: "Register | HORIZON 2027 — BCREC Tech Fest",
  description:
    "Register for HORIZON 2K27 at Dr. B. C. Roy Engineering College, Durgapur. Choose any 3 events from Events 1–13 (Rs. 250) or submit an abstract for Event 14 IDEA2IMPACT (Free).",
};

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-neutral-900">
      {/* Subtle Grid Pattern matching existing site */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.45] [background-image:linear-gradient(to_right,#fcd34d_1px,transparent_1px),linear-gradient(to_bottom,#fcd34d_1px,transparent_1px)] [background-size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_90%)]"
      />

      <div className="relative z-10 pb-14 pt-28 sm:pt-32">
        {/* Page Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-4 pt-4 sm:px-10 md:px-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-yellow px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
              <Clock className="h-3.5 w-3.5 text-secondary" />
              Last Date for Both Forms: {registrationInfo.deadline}
            </div>

            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-secondary hover:text-white"
            >
              View All 14 Events
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            {festivalOverview.institution}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-black text-5xl leading-[0.95] tracking-tight text-primary sm:text-6xl md:text-7xl">
              EVENT <span className="text-secondary">REGISTRATION</span>
            </h1>
            <span className="bg-yellow px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-amber sm:text-sm">
              HORIZON 2K27
            </span>
          </div>

          <p className="mt-3 font-mono text-sm font-bold uppercase tracking-[0.2em] text-amber sm:text-base">
            {festivalOverview.dates} • {registrationInfo.openTo}
          </p>

          {/* Jump Links */}
          <nav
            aria-label="Registration Options"
            className="mt-7 flex flex-wrap gap-2.5 border-y border-[#e8dfd2] py-4"
          >
            <a
              href="#registration-track-a"
              className="rounded-full bg-primary px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-yellow transition hover:bg-secondary hover:text-white"
            >
              Option A: Events 1–13 (Rs. 250)
            </a>
            <a
              href="#registration-track-b"
              className="rounded-full bg-secondary px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-primary hover:text-yellow"
            >
              Option B: Event 14 IDEA2IMPACT (Free)
            </a>
          </nav>
        </section>

        <RegistrationSection showHeader={false} />
      </div>
    </div>
  );
}
