import Image from "next/image";
import { ArrowDown, Calendar, MapPin, Sparkles } from "lucide-react";
import About from "@/app/components/About";
import Team from "@/app/components/Team";
import Teacher from "@/app/components/Teacher";
import Gallery from "@/app/components/Gallery";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-clip">
      {/* HERO - STAYS PINNED ON DESKTOP */}
      <section className="relative z-0 flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#fffdf8] lg:sticky lg:top-0">
        {/* Subtle Architectural Grid & Warm Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.18] [background-image:linear-gradient(to_right,#510424_1px,transparent_1px),linear-gradient(to_bottom,#510424_1px,transparent_1px)] [background-size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-16 z-0 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-yellow/30 blur-3xl"
        />

        {/* Campus Silhouette */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
          <Image
            src="/images/bcrec.png"
            alt="BCREC Campus"
            width={1920}
            height={600}
            priority
            sizes="100vw"
            className="h-auto w-full object-contain object-bottom"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-24 pt-24 text-center sm:px-8 sm:pb-36 sm:pt-28 lg:pb-44 lg:pt-32">
          {/* Eyebrow Pill */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2 shrink-0 rounded-full bg-secondary">
              <span className="absolute h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-primary sm:text-xs">
              Dr. B. C. Roy Engineering College • Durgapur
            </span>
          </div>

          {/* Main Display Title */}
          <div className="flex flex-col items-center">
            <h1 className="font-black text-6xl leading-[0.88] tracking-tight text-primary sm:text-8xl md:text-9xl">
              HORIZON
            </h1>

            <div className="-mt-1 flex items-center justify-center gap-2.5 font-black sm:-mt-2 sm:gap-3.5">
              <span className="text-3xl leading-none text-amber sm:text-4xl md:text-5xl">
                2027
              </span>
              <span className="bg-secondary px-4 py-1 text-xl leading-none text-white shadow-md sm:text-2xl md:text-3xl">
                TECH FEST
              </span>
            </div>

            <span className="mt-4 inline-block -rotate-2 bg-yellow px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-amber shadow-sm sm:text-sm">
              Imagine • Innovate • Build
            </span>
          </div>

          {/* Date & Venue */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-[#e8dfd2] bg-white/85 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-primary shadow-sm backdrop-blur-sm sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0 text-secondary" />
              25–26 February 2027 • 9:00 AM – 4:00 PM
            </span>
            <span className="hidden h-4 w-px bg-[#e8dfd2] sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-secondary" />
              BCREC Campus, Durgapur
            </span>
          </div>

          {/* Deadline & Scroll Cue */}
          <div className="mt-5 flex flex-col items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950/90 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-yellow shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Reg. Deadline: 25 Jan 2027, 5:00 PM IST
            </span>

            <a
              href="#about"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-primary/85 transition-colors hover:text-secondary"
            >
              Scroll to discover
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      <About />
      <Teacher />
      <Gallery />
      <Team />
      <Contact />
    </main>
  );
}
