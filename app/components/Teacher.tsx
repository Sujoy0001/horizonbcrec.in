
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

const teacherImage =
  "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796810315/SUJOYGARAI._oqlutt.jpg";

const teachers = [
  {
    name: "Prof. (Dr. ) Arindam Mondal",
    role: "Principal",
    department: "Dr. B. C. Roy Engineering College",
    image: "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912498/Arindam_Mondal_bmtwek.jpg",
    message:
      "It's a great pleasure to welcome you for the Annual Tech Fest HORIZON 2k27. For an Engineering College, Technical Festival is like a real festive season for the students and faculties to celebrate. This is also an opportunity to showcase the talent each student have, which may not reflect in the grade scores.\n\nMy best wishes to all and enjoy the festival.\n\nBest regards,",
    featured: true,
    isLetter: true,
  },
  {
    name: "Dr. Anirban Chattopadhyay",
    role: "Convener — Horizon 2k27",
    department: "Faculty Coordinator",
    image: "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912297/Anirban_etq6vs.jpg",
    message:
      "It gives me immense pleasure to welcome you to Horizon 2k27, our annual tech fest that celebrates innovation, creativity, and technical excellence. I encourage all participants to explore, compete, and collaborate as we shape ideas that define the future.",
    featured: false,
    isLetter: false,
  },
  {
    name: "Biswajit Mondal",
    role: "Joint Convener - Horizon 2k27",
    department: "Faculty Coordinator",
    image: "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912296/jc_utsa3r.jpg",
    message:
      "Horizon 2k27 is a platform to challenge intellect, showcase talent, and foster teamwork across diverse domains of technology. I wish all participants a rewarding experience filled with learning, innovation, and success.",
    featured: false,
    isLetter: false,
  },
  {
    name: "AMIT KOTAL",
    role: "Treasurer Horizon 2k27",
    department: "Faculty Coordinator",
    image: "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912296/amitkotal_zmpb4k.jpg",
    message:
      "As the Treasurer of Horizon Tech Fest, I am proud to support a platform that celebrates innovation, creativity, and technical excellence. Horizon brings together passionate minds to learn, compete, and collaborate while ensuring every resource is utilized to deliver a memorable and impactful experience for all participants.",
    featured: false,
    isLetter: false,
  },
];

export default function Teacher() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    let rafId = 0;

    const update = () => {
      const firstCard = track.querySelector<HTMLElement>("article");
      const lastCard = track.querySelector<HTMLElement>(
        "article:last-child"
      );

      if (!firstCard || !lastCard) return;

      const sectionRect = section.getBoundingClientRect();

      // Actual scroll progress through this section
      const totalScroll = section.offsetHeight - window.innerHeight;

      const scrolled = Math.min(
        Math.max(-sectionRect.top, 0),
        totalScroll
      );

      const progress =
        totalScroll > 0 ? scrolled / totalScroll : 0;

      const viewportWidth = window.innerWidth;

      const firstWidth = firstCard.offsetWidth;
      const lastWidth = lastCard.offsetWidth;

      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || 0;

      // Center the first card
      const startX = (viewportWidth - firstWidth) / 2;

      // Center the final card
      const trackWidth = track.scrollWidth;
      const endX = viewportWidth - trackWidth -
        (viewportWidth - lastWidth) / 2;

      const x = startX + (endX - startX) * progress;

      setTranslateX(x);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;

      rafId = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faculty"
      aria-labelledby="faculty-heading"
      className="relative z-30 bg-background text-white rounded-t-4xl"
      style={{
        height: `${teachers.length * 110 + 100}vh`,
      }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden bg-background rounded-t-4xl">

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,yellow_1px,transparent_1px),linear-gradient(to_bottom,yellow_1px,transparent_1px)] [background-size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_95%)]"
      />

        {/* Header */}
        <header className="relative z-10 shrink-0 px-5 pb-6 pt-16 sm:px-10 md:px-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="relative flex h-2 w-2 rounded-full bg-yellow">
              <span className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            </span>

            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.4em] text-primary">
              Guidance & Leadership
            </span>
          </div>

          <h2
            id="faculty-heading"
            className="text-[clamp(2rem,5vw,4rem)] font-black text-primary leading-[0.9] tracking-tighter"
          >
            THE MINDS{" "}
            <span className="text-yellow">BEHIND</span>{" "}
            <span className="text-secondary">THE FESTIVAL</span>
            <span className="text-secondary"> .</span>
          </h2>
        </header>

        {/* Horizontal cards */}
        <div className="relative flex min-h-0 flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-center gap-6 will-change-transform sm:gap-10"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
            }}
          >
            {teachers.map((member) => (
              <article
                key={member.role}
                className={`group flex w-[90vw] min-h-100 shrink-0 flex-col rounded-3xl p-6 sm:w-[70vw] md:w-[55vw] lg:w-[42vw] xl:w-[34vw] sm:p-8 ${
                  member.featured
                    ? "bg-amber/90 text-primary-foreground shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] ring-1 ring-primary/50"
                    : "bg-white text-neutral-900 shadow-2xl shadow-black/50 ring-1 ring-white/10"
                }`}
              >
                {/* Profile */}
                <div className="mb-6 flex items-center gap-4 sm:gap-5">
                  <div className="relative h-30 w-30 shrink-0 overflow-hidden rounded-full lg:rounded-md ring-2 ring-black/5 sm:h-28 sm:w-28">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="102px"
                      className="object-cover border-4 border-white rounded-full lg:rounded-md transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight sm:text-3xl">
                      {member.name}
                    </h3>

                    <p
                      className={`mt-1 text-base font-semibold ${
                        member.featured
                          ? "text-primary-foreground/80"
                          : "text-blue-600"
                      }`}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Message */}
                <div
                  className={`flex-1 text-[13px] leading-relaxed sm:text-sm ${
                    member.featured
                      ? "text-primary-foreground/90"
                      : "text-neutral-900"
                  }`}
                >
                  {member.isLetter ? (
                    <div>
                      {member.message
                        .split("\n\n")
                        .map((paragraph, i) => (
                          <p key={i} className="mb-3 last:mb-0">
                            {paragraph}
                          </p>
                        ))}

                      <p className="mt-4 font-bold text-base">
                        {member.name}
                        <br />
                        <span className="text-md font-normal opacity-70">
                          {member.role}, {member.department}
                        </span>
                      </p>
                    </div>
                  ) : (
                    <p className="text-[16px]">{member.message}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
