import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  Sparkles,
  Trophy,
} from "lucide-react";
import { RoundedButton } from "./ui/Button";

const highlights = [
  {
    tag: "Option A • College Track",
    title: "14 College Competitions",
    detail:
      "Choose any 3 events from Events 1–13 for Rs. 250 total — coding, robotics, CTF, quizzing, startups, gaming & more.",
    href: "/events",
    cta: "Browse College Events",
  },
  {
    tag: "Option B • Special Event",
    title: "IDEA2IMPACT — Innovate India",
    detail:
      "Free abstract screening & live working prototype showcase for social impact innovation.",
    href: "/register#registration-track-b",
    cta: "Submit Abstract (Free)",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-30 flex min-h-screen min-w-full items-center overflow-hidden rounded-t-4xl bg-white bg-cover bg-center bg-no-repeat px-5 py-16 sm:px-10 sm:py-20 md:px-16 lg:sticky lg:top-0"
      style={{
        backgroundImage: "url('/images/about-bg.png')",
      }}
    >
      {/* Subtle readability wash over background artwork */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-white/25 backdrop-blur-[1px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* Left Column: Narrative, Metadata, CTAs */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-0.5 w-10 bg-primary" />
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary sm:text-sm">
              Discover Horizon 2027
            </p>
          </div>

          <h2 className="font-black text-4xl leading-[0.95] tracking-tight text-primary sm:text-5xl md:text-6xl">
            IMAGINE. <span className="text-secondary">INNOVATE.</span>
            <br />
            BUILD &amp; COMPETE.
          </h2>

          <p className="mt-5 max-w-2xl font-sans text-base font-semibold leading-relaxed text-neutral-900 sm:text-lg">
            HORIZON 2K27 is a two-day technical and innovation festival bringing
            together B.Tech &amp; Diploma engineering students (1st year to
            final year) and visiting school learners (Classes VIII–XII) for a
            celebration of technology, creativity, problem-solving, and
            entrepreneurship.
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            Featuring <strong>14 college-level competitions</strong> and{" "}
            <strong>3 dedicated school-level competitions</strong> (17 total),
            mapped across all 17 Allied Chapters and Clubs of Dr. B. C. Roy
            Engineering College, Durgapur.
          </p>

          {/* Key Event Details Grid */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-[#e8dfd2] bg-white/90 p-4 shadow-sm">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                  Event Dates
                </p>
                <p className="mt-0.5 text-base font-bold text-primary">
                  25–26 February 2027
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#e8dfd2] bg-white/90 p-4 shadow-sm">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                  Festival Hours
                </p>
                <p className="mt-0.5 text-base font-bold text-primary">
                  9:00 AM – 4:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <RoundedButton href="/register">Register Now</RoundedButton>
            <RoundedButton href="/events">View Event Directory</RoundedButton>
          </div>
        </div>

        {/* Right Column: Festival Breakdown & Track Cards */}
        <div className="flex flex-col gap-4">
          {/* Dark Festival Overview Card */}
          <div className="rounded-3xl bg-neutral-950 p-6 text-white shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-yellow">
                Festival At A Glance
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3" />
                17 Allied Clubs
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-y border-white/10 py-4 text-center">
              <div>
                <p className="font-black text-3xl text-yellow sm:text-4xl">
                  14
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
                  College Events
                </p>
              </div>
              <div>
                <p className="font-black text-3xl text-yellow sm:text-4xl">
                  03
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
                  School Events
                </p>
              </div>
              <div>
                <p className="font-black text-3xl text-yellow sm:text-4xl">
                  17
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
                  Total Contests
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5 text-xs text-white/90 sm:text-sm">
              <Trophy className="h-4 w-4 shrink-0 text-yellow" />
              <span>
                Attractive prizes for 1st, 2nd &amp; 3rd positions +
                participation certificates.
              </span>
            </div>
          </div>

          {/* Track Highlights */}
          <div className="grid gap-3">
            {highlights.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between gap-2 rounded-2xl border border-[#e8dfd2] bg-white/95 p-4 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-amber">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary group-hover:text-primary">
                    {item.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
                <h3 className="font-black text-lg text-primary sm:text-xl">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-700 sm:text-sm">
                  {item.detail}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
