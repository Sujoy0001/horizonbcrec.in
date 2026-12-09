
import { RoundedButton } from "./ui/Button";

export default function About() {
  return (
    <section
      id="about"
      className="sticky bg-background top-0 z-10 flex min-h-screen min-w-full items-start overflow-hidden rounded-t-4xl bg-cover bg-center bg-no-repeat px-6 py-14 sm:px-12 md:px-20"
      style={{
        backgroundImage: "url('/images/about-bg.png')",
      }}
    >
      {/* Content */}
      <div className="relative z-10 mx-auto min-w-full ">

        {/* Section label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-primary" />
          <p className="font-black text-3xl font-bold uppercase tracking-[0.3em] text-primary">
            Discover Horizon 2027
          </p>
        </div>

        {/* Description */}
        <p className="mt-2 max-w-4xl font-sans font-semibold leading-relaxed text-black sm:text-lg md:text-xl">
          HORIZON 27 is a two-day technical festival bringing together engineering students, young innovators and school learners for a celebration of technology, creativity, problem-solving and entrepreneurship. The festival will feature 13 college-level competitions alongside three dedicated school-level competitions.
        </p>

        {/* Event details */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-secondary">
              Event dates
            </p>
            <p className="mt-1 text-lg font-bold text-pink-950">
              25–26 February 2027
            </p>
          </div>

          <div className="hidden h-10 w-px bg-gray-300 sm:block" />

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-secondary">
              Location
            </p>
            <p className="mt-1 text-lg font-bold text-pink-950">
              BCREC, Durgapur
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <RoundedButton disabled>
            Registration opening soon
          </RoundedButton>
        </div>

      </div>
    </section>
  );
}
