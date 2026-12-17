import { Award, CalendarClock, ShieldCheck, Info } from "lucide-react";
import {
  clubMappings,
  festivalOverview,
  scheduleDays,
  type ScheduleDay,
} from "@/data/events";

export function ClubMappingSection() {
  return (
    <section
      id="club-mapping"
      className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:px-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
            Allied Chapters &amp; Clubs
          </p>
          <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
            MASTER <span className="text-secondary">CLUB MAPPING.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-neutral-700">
          Each competition is assigned a Primary Host Club (rulebooks, problem
          statements, judging rubrics, and execution) and verified against the
          two-day schedule for zero faculty convenor clashes.
        </p>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-3xl border border-[#e8dfd2] bg-white shadow-xl shadow-black/5 lg:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-neutral-950 font-mono text-xs uppercase tracking-wider text-yellow">
              <th className="px-5 py-4">#</th>
              <th className="px-5 py-4">Event Name &amp; Focus</th>
              <th className="px-5 py-4">Primary Host Club (Lead)</th>
              <th className="px-5 py-4">Primary Faculty Convenor(s)</th>
              <th className="px-5 py-4">Mapping Rationale</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e8dfd2]">
            {clubMappings.map((row) => (
              <tr
                key={row.serial}
                className="transition-colors hover:bg-yellow/15"
              >
                <td className="px-5 py-4 font-mono font-bold text-secondary">
                  {String(row.serial).padStart(2, "0")}
                </td>
                <td className="px-5 py-4">
                  <p className="font-black text-base text-primary">
                    {row.eventName}
                  </p>
                  <p className="text-xs font-semibold text-neutral-600">
                    {row.focus}
                  </p>
                </td>
                <td className="px-5 py-4 font-semibold text-neutral-900">
                  {row.primaryHostClub}
                </td>
                <td className="px-5 py-4 text-neutral-800">
                  {row.facultyConvenors.map((convenor) => (
                    <div key={convenor}>{convenor}</div>
                  ))}
                </td>
                <td className="px-5 py-4 text-neutral-700">
                  {row.mappingRationale}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile / Tablet Cards */}
      <div className="grid gap-4 lg:hidden">
        {clubMappings.map((row) => (
          <div
            key={row.serial}
            className="rounded-2xl border border-[#e8dfd2] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="bg-neutral-950 px-2.5 py-0.5 font-mono text-xs font-bold text-yellow">
                #{String(row.serial).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs font-bold text-secondary">
                {row.focus}
              </span>
            </div>
            <h3 className="mt-2 font-black text-xl text-primary">
              {row.eventName}
            </h3>
            <p className="mt-2 text-sm text-neutral-900">
              <span className="font-mono text-xs font-bold uppercase text-primary">
                Host Club:{" "}
              </span>
              {row.primaryHostClub}
            </p>
            <p className="mt-1 text-sm text-neutral-800">
              <span className="font-mono text-xs font-bold uppercase text-primary">
                Convenor(s):{" "}
              </span>
              {row.facultyConvenors.join(", ")}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              {row.mappingRationale}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

type ScheduleSectionProps = {
  schoolOnly?: boolean;
};

function DayScheduleCard({
  day,
  schoolOnly,
}: {
  day: ScheduleDay;
  schoolOnly?: boolean;
}) {
  const items = schoolOnly
    ? day.items.filter((item) => item.isSchoolHighlight)
    : day.items;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#e8dfd2] bg-white shadow-xl shadow-black/5">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-neutral-950 px-6 py-4">
        <span className="bg-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-neutral-950">
          {day.dayLabel}
        </span>
        <span className="font-mono text-xs font-bold tracking-wider text-white sm:text-sm">
          {day.dateLabel}
        </span>
      </div>

      <ul className="divide-y divide-[#e8dfd2]">
        {items.map((item, idx) => (
          <li
            key={`${day.dayLabel}-${item.time}-${idx}`}
            className={`flex flex-col gap-1 px-6 py-3.5 sm:flex-row sm:items-center sm:gap-6 ${
              item.isSchoolHighlight && !schoolOnly ? "bg-yellow/15" : ""
            }`}
          >
            <span className="w-44 shrink-0 font-mono text-xs font-bold uppercase tracking-wide text-secondary sm:text-sm">
              {item.time}
            </span>
            <span className="text-sm font-semibold text-neutral-900 sm:text-base">
              {item.activity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScheduleSection({ schoolOnly = false }: ScheduleSectionProps) {
  const daysToShow = schoolOnly
    ? scheduleDays.filter((day) => day.dayLabel === "DAY 2")
    : scheduleDays;

  return (
    <section
      id="schedule"
      className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:px-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
            <CalendarClock className="h-4 w-4" />
            {schoolOnly ? "Day 2 School Segment" : "Proposed Two-Day Programme"}
          </p>
          <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
            {schoolOnly ? (
              <>
                SCHOOL <span className="text-secondary">SCHEDULE.</span>
              </>
            ) : (
              <>
                FESTIVAL <span className="text-secondary">SCHEDULE.</span>
              </>
            )}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-neutral-700">
          {schoolOnly
            ? "School-level competitions run on Day 2 (26 February 2027) from 9:30 AM to 2:30 PM, concluding with the prize distribution ceremony."
            : "All activities are scheduled within college operating hours of 9:00 AM to 4:00 PM. Parallel sessions will be conducted in designated venues."}
        </p>
      </div>

      <div
        className={`grid gap-8 ${
          daysToShow.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"
        }`}
      >
        {daysToShow.map((day) => (
          <DayScheduleCard
            key={day.dayLabel}
            day={day}
            schoolOnly={schoolOnly}
          />
        ))}
      </div>
    </section>
  );
}

type AwardsAndLogisticsSectionProps = {
  focus?: "college" | "school";
};

export function AwardsAndLogisticsSection({
  focus = "college",
}: AwardsAndLogisticsSectionProps) {
  return (
    <section
      id="awards"
      className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-10 md:px-16"
    >
      <div className="mb-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-secondary">
          Recognition &amp; Arrangements
        </p>
        <h2 className="mt-2 font-black text-3xl tracking-tight text-primary sm:text-5xl">
          AWARDS &amp; <span className="text-secondary">LOGISTICS.</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#e8dfd2] bg-white p-6 shadow-lg shadow-black/5 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow text-primary">
              <Award className="h-5 w-5" />
            </span>
            <h3 className="font-black text-xl text-primary sm:text-2xl">
              Awards &amp; Recognition
            </h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-800 sm:text-base">
            {focus === "school"
              ? festivalOverview.awards.school
              : festivalOverview.awards.college}
          </p>
          {focus === "college" && (
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {festivalOverview.awards.school}
            </p>
          )}
        </div>

        <div className="rounded-3xl border border-[#e8dfd2] bg-white p-6 shadow-lg shadow-black/5 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h3 className="font-black text-xl text-primary sm:text-2xl">
              Event Management &amp; Logistics
            </h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-800 sm:text-base">
            {festivalOverview.awards.logistics}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber/20 bg-yellow/30 p-5 text-sm text-amber">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p className="leading-relaxed">
          <strong className="font-mono uppercase tracking-wide text-primary">
            Note:{" "}
          </strong>
          {festivalOverview.awards.note}
        </p>
      </div>
    </section>
  );
}
