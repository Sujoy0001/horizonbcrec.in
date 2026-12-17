
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { teamMembers } from "../../data/team";

export default function Team() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: "prev" | "next") => {
    const container = sliderRef.current;
    if (!container) return;

    const card = container.querySelector(".team-card") as HTMLElement;
    if (!card) return;

    const distance = card.offsetWidth + 24;

    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;

    const card = container.querySelector(".team-card") as HTMLElement;
    if (!card) return;

    const index = Math.round(
      container.scrollLeft / (card.offsetWidth + 24)
    );

    setActiveIndex(index);
  };

  const goToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;

    const card = container.querySelector(".team-card") as HTMLElement;
    if (!card) return;

    container.scrollTo({
      left: index * (card.offsetWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="team"
      className="relative z-40 min-h-screen overflow-hidden rounded-t-4xl bg-white px-5 py-14 text-neutral-900 sm:px-10 sm:py-16 md:px-16 lg:sticky lg:-top-20 lg:py-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.25] [background-image:linear-gradient(to_right,black_1px,transparent_1px),linear-gradient(to_bottom,black_1px,transparent_1px)] [background-size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="text-md font-bold uppercase tracking-[0.3em] text-secondary">
            The People Behind The Magic
          </p>
          <h2 className="text-5xl font-black tracking-tight text-primary sm:text-6xl md:text-7xl">
            MEET THE <span className="text-secondary">TEAM.</span>
          </h2>

          <p className="mx-auto max-w-xl text-base text-amber sm:text-lg">
            Meet the passionate minds working together to make
            HORIZON 2027 an unforgettable experience.
          </p>
        </div>

        {/* Team Slider */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="grid auto-cols-[85%] grid-flow-col gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-8 pt-2 px-2 sm:auto-cols-[48%] lg:auto-cols-[calc(33.333%-16px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="team-card relative h-120 snap-start overflow-hidden rounded-4xl border border-gray-200 bg-white shadow-xl shadow-black/10 transition-transform duration-300 hover:-translate-y-2"
            >
              {/* Dark Curved Header */}
              <div className="absolute left-0 top-0 h-44 w-full overflow-hidden">
                <div className="absolute inset-0 rounded-b-[50%] bg-neutral-950" />

                <div className="absolute inset-x-0 top-5 text-center">
                  <p className="font-mono text-xs font-bold tracking-[0.3em] text-yellow">
                    HORIZON
                  </p>
                  <p className="mt-1 text-3xl font-black tracking-widest text-white">
                    2027
                  </p>
                </div>
              </div>

              {/* Profile */}
              <div className="absolute left-1/2 top-31.25 flex -translate-x-1/2 flex-col items-center">
                <div className="relative flex h-48 w-48 items-center justify-center">

                  <div className="absolute inset-2 rotate-6 rounded-4xl bg-yellow transition-transform duration-500 group-hover:rotate-0" />

                  {/* Member Image */}
                  {member.imageUrl ? (
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      width={190}
                      height={190}
                      className="relative z-10 h-full w-full object-contain rounded-4xl"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="relative z-10 flex h-full w-full items-center justify-center text-4xl font-black text-neutral-950/60"
                    >
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="mt-3 w-64 text-center text-lg font-mono font-extrabold text-neutral-950">
                  {member.name}
                </h3>

                {/* Role */}
                <div className="relative mt-5 flex min-w-55 items-center justify-center bg-neutral-100 px-5 py-3 shadow-sm">
                  <span className="absolute -left-2 h-8 w-3 rounded-sm bg-yellow" />
                  <span className="text-base font-mono font-extrabold text-neutral-950">
                    {member.role}
                  </span>
                  <span className="absolute -right-2 h-8 w-3 rounded-sm bg-yellow" />
                </div>

                {/* Department */}
                <p className="mt-4 font-mono text-[12px] font-extrabold tracking-[0.25em] text-primary">
                  {member.department}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="mt-0 flex items-center justify-center gap-5">

          <button
            onClick={() => scroll("prev")}
            aria-label="Previous team members"
            className="flex cursor-pointer h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-red-600"
          >
            <ArrowLeft size={25} />
          </button>

          {/* Pagination */}
          <div className="flex items-center gap-2">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                aria-label={`Go to team member ${index + 1}`}
                className={`h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-9 bg-red-600"
                    : "w-3 bg-gray-300 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => scroll("next")}
            aria-label="Next team members"
            className="flex cursor-pointer h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-red-600"
          >
            <ArrowRight size={25} />
          </button>

        </div>

      </div>
    </section>
  );
}
