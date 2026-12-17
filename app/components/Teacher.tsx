"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type TeacherProfile = {
  name: string;
  role: string;
  department: string;
  image: string;
  message: string;
  featured: boolean;
  isLetter: boolean;
};

const teachers: TeacherProfile[] = [
  {
    name: "Prof. (Dr. ) Arindam Mondal",
    role: "Principal",
    department: "Dr. B. C. Roy Engineering College",
    image:
      "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912498/Arindam_Mondal_bmtwek.jpg",
    message:
      "It's a great pleasure to welcome you for the Annual Tech Fest HORIZON 2k27. For an Engineering College, Technical Festival is like a real festive season for the students and faculties to celebrate. This is also an opportunity to showcase the talent each student have, which may not reflect in the grade scores.\n\nMy best wishes to all and enjoy the festival.\n\nBest regards,",
    featured: true,
    isLetter: true,
  },
  {
    name: "Dr. Anirban Chattopadhyay",
    role: "Convener — Horizon 2k27",
    department: "Faculty Coordinator",
    image:
      "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912297/Anirban_etq6vs.jpg",
    message:
      "It gives me immense pleasure to welcome you to Horizon 2k27, our annual tech fest that celebrates innovation, creativity, and technical excellence. I encourage all participants to explore, compete, and collaborate as we shape ideas that define the future.",
    featured: false,
    isLetter: false,
  },
  {
    name: "Biswajit Mondal",
    role: "Joint Convener - Horizon 2k27",
    department: "Faculty Coordinator",
    image:
      "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912296/jc_utsa3r.jpg",
    message:
      "Horizon 2k27 is a platform to challenge intellect, showcase talent, and foster teamwork across diverse domains of technology. I wish all participants a rewarding experience filled with learning, innovation, and success.",
    featured: false,
    isLetter: false,
  },
  {
    name: "AMIT KOTAL",
    role: "Treasurer Horizon 2k27",
    department: "Faculty Coordinator",
    image:
      "https://res.cloudinary.com/dkz8ihu88/image/upload/v1796912296/amitkotal_zmpb4k.jpg",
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
      const lastCard = track.querySelector<HTMLElement>("article:last-child");

      if (!firstCard || !lastCard) return;

      const sectionRect = section.getBoundingClientRect();
      const totalScroll = section.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-sectionRect.top, 0), totalScroll);
      const progress = totalScroll > 0 ? scrolled / totalScroll : 0;

      const viewportWidth = window.innerWidth;
      const firstWidth = firstCard.offsetWidth;
      const lastWidth = lastCard.offsetWidth;

      const startX = (viewportWidth - firstWidth) / 2;
      const trackWidth = track.scrollWidth;
      const endX =
        viewportWidth - trackWidth - (viewportWidth - lastWidth) / 2;

      setTranslateX(startX + (endX - startX) * progress);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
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
      className="relative z-30 rounded-t-4xl bg-white text-neutral-900"
      style={{
        height: `${teachers.length * 100 + 80}vh`,
      }}
    >
      <div
        className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden rounded-t-4xl bg-white bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/about-bg.png')",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-white/60"
        />

        {/* Header */}
        <header className="relative z-10 shrink-0 px-5 pb-3 pt-20 sm:px-10 sm:pb-4 sm:pt-24 md:px-16 md:pt-28">
          <div className="mb-3 flex items-center gap-3">
            <span className="relative flex h-2 w-2 rounded-full bg-yellow">
              <span className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.4em] text-primary">
              Guidance &amp; Leadership
            </span>
          </div>

          <h2
            id="faculty-heading"
            className="font-black text-[clamp(2rem,5vw,4rem)] leading-[0.9] tracking-tighter text-primary"
          >
            THE MINDS{" "}
            <span className="text-amber">BEHIND</span>{" "}
            <span className="text-secondary">THE FESTIVAL.</span>
          </h2>
        </header>

        {/* Horizontal cards */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-6 will-change-transform sm:gap-8"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
            }}
          >
            {teachers.map((member) => (
              <article
                key={member.role}
                className={`group flex w-[86vw] shrink-0 flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:w-[62vw] sm:p-7 md:w-[48vw] lg:w-[38vw] xl:w-[31vw] ${
                  member.featured
                    ? "bg-amber text-white shadow-xl shadow-black/20"
                    : "border border-[#e8dfd2] bg-white text-neutral-900 shadow-lg shadow-black/10"
                }`}
              >
                {/* Profile */}
                <div className="flex items-center gap-4">
                  <div
                    className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 sm:h-22 sm:w-22 ${
                      member.featured ? "ring-yellow" : "ring-[#e8dfd2]"
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="88px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className={`text-lg font-extrabold leading-snug tracking-tight sm:text-xl ${
                        member.featured ? "text-white" : "text-primary"
                      }`}
                    >
                      {member.name}
                    </h3>

                    <p
                      className={`mt-1 font-mono text-xs font-bold uppercase tracking-wider ${
                        member.featured ? "text-yellow" : "text-secondary"
                      }`}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Divider + Message */}
                <div
                  className={`mt-4 max-h-[48dvh] flex-1 overflow-y-auto border-t pt-4 text-xs leading-relaxed sm:mt-5 sm:max-h-none sm:text-[15px] ${
                    member.featured
                      ? "border-white/15 text-white/90"
                      : "border-[#e8dfd2] text-neutral-700"
                  }`}
                >
                  {member.isLetter ? (
                    <div>
                      {member.message.split("\n\n").map((paragraph, i) => (
                        <p key={i} className="mb-2.5 last:mb-0">
                          {paragraph}
                        </p>
                      ))}

                      <p className="mt-4 text-sm font-bold text-white">
                        {member.name}
                        <br />
                        <span className="text-xs font-normal text-white/75">
                          {member.role}, {member.department}
                        </span>
                      </p>
                    </div>
                  ) : (
                    <p>{member.message}</p>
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
