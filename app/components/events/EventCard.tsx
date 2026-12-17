import Image from "next/image";
import Link from "next/link";
import { Calendar, Award, Users, Building2, Sparkles, Ticket } from "lucide-react";
import type { HorizonEvent } from "@/data/events";

type EventCardProps = {
  event: HorizonEvent;
};

export default function EventCard({ event }: EventCardProps) {
  const paddedNumber = String(event.number).padStart(2, "0");

  return (
    <article
      id={event.id}
      className="group relative flex flex-col gap-6 rounded-3xl border border-[#e8dfd2] bg-white p-5 shadow-xl shadow-black/5 transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-start sm:p-6"
    >
      {/* Vertical Poster Space (bg-yellow placeholder until posterImage is added) */}
      <div className="mx-auto w-full max-w-[240px] shrink-0 sm:mx-0 sm:w-[205px] md:w-[220px]">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-amber/15 bg-yellow shadow-md">
          {event.posterImage ? (
            <Image
              src={event.posterImage}
              alt={event.posterAlt}
              fill
              sizes="(max-width: 640px) 240px, 220px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4 text-primary">
              <div className="flex items-center justify-between gap-2">
                <span className="bg-primary px-2 py-0.5 font-mono text-xs font-bold tracking-widest text-yellow">
                  #{paddedNumber}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber">
                  {event.category === "school" ? "JUNIOR 27" : "HORIZON 27"}
                </span>
              </div>

              <div className="my-auto text-center">
                <p className="font-black text-xl leading-tight tracking-tight text-primary">
                  {event.title}
                </p>
                <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber/80">
                  {event.subtitle}
                </p>
              </div>

              <div className="border-t border-amber/20 pt-2 text-center">
                <span className="inline-block bg-secondary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                  Poster Coming Soon
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Event Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-neutral-950 px-2.5 py-0.5 font-mono text-xs font-bold tracking-widest text-yellow">
            EVENT {paddedNumber}
          </span>
          {event.badge && (
            <span className="inline-flex items-center gap-1 bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              <Sparkles className="h-3 w-3" />
              {event.badge}
            </span>
          )}
          {event.registrationTag && event.registrationHref && (
            <Link
              href={event.registrationHref}
              className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-yellow/40 px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary transition-colors hover:bg-primary hover:text-yellow"
            >
              <Ticket className="h-3 w-3" />
              {event.registrationTag}
            </Link>
          )}
        </div>

        <h3 className="mt-3 font-black text-2xl leading-tight tracking-tight text-primary sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-secondary sm:text-sm">
          {event.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-neutral-800 sm:text-base">
          {event.description}
        </p>

        {/* Themes or Rounds (for School Events) */}
        {event.themes && event.themes.length > 0 && (
          <div className="mt-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Suggested Themes
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {event.themes.map((theme) => (
                <li
                  key={theme}
                  className="rounded-full border border-amber/20 bg-yellow/35 px-3 py-1 text-xs font-semibold text-amber"
                >
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        )}

        {event.rounds && event.rounds.length > 0 && (
          <div className="mt-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Proposed Rounds
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {event.rounds.map((round) => (
                <li
                  key={round}
                  className="rounded-full border border-amber/20 bg-yellow/35 px-3 py-1 text-xs font-semibold text-amber"
                >
                  {round}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Metadata Grid */}
        <dl className="mt-4 space-y-2 border-t border-[#e8dfd2] pt-4 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <div>
              <dt className="inline font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                Format:{" "}
              </dt>
              <dd className="inline text-neutral-800">{event.format}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <div>
              <dt className="inline font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                Schedule:{" "}
              </dt>
              <dd className="inline text-neutral-800">{event.schedule}</dd>
            </div>
          </div>

          {event.judging && (
            <div className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <dt className="inline font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  Judging:{" "}
                </dt>
                <dd className="inline text-neutral-800">{event.judging}</dd>
              </div>
            </div>
          )}

          {event.clubAssignments && event.clubAssignments.length > 0 && (
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div className="space-y-1">
                {event.clubAssignments.map((assignment) => (
                  <div key={`${assignment.club}-${assignment.focusLabel ?? ""}`}>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                      {assignment.focusLabel
                        ? `${assignment.focusLabel}: `
                        : "Lead Club: "}
                    </span>
                    <span className="font-semibold text-neutral-900">
                      {assignment.club}
                    </span>
                    <span className="text-neutral-600">
                      {" "}
                      • Convenor: {assignment.convenors.join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}
