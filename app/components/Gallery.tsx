
"use client";

import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=85",
    alt: "College students",
    position: "md:col-start-1 md:col-end-4 md:row-start-1 md:row-end-5",
    mobile: "col-span-1 row-span-3",
    rotate: "-rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=900&q=85",
    alt: "Students celebrating",
    position: "md:col-start-4 md:col-end-8 md:row-start-1 md:row-end-4",
    mobile: "col-span-1 row-span-2",
    rotate: "rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=85",
    alt: "Team collaboration",
    position: "md:col-start-8 md:col-end-10 md:row-start-1 md:row-end-5",
    mobile: "col-span-1 row-span-3",
    rotate: "-rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85",
    alt: "Technical event",
    position: "md:col-start-10 md:col-end-13 md:row-start-1 md:row-end-4",
    mobile: "col-span-1 row-span-2",
    rotate: "rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=85",
    alt: "College friends",
    position: "md:col-start-1 md:col-end-4 md:row-start-5 md:row-end-8",
    mobile: "col-span-1 row-span-2",
    rotate: "rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=85",
    alt: "Technology workshop",
    position: "md:col-start-4 md:col-end-7 md:row-start-4 md:row-end-8",
    mobile: "col-span-1 row-span-3",
    rotate: "-rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=900&q=85",
    alt: "Event memories",
    position: "md:col-start-7 md:col-end-10 md:row-start-5 md:row-end-8",
    mobile: "col-span-1 row-span-2",
    rotate: "rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900&q=85",
    alt: "Festival celebration",
    position: "md:col-start-10 md:col-end-13 md:row-start-4 md:row-end-8",
    mobile: "col-span-1 row-span-3",
    rotate: "-rotate-1",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="sticky -top-200 md:-top-20 lg:top-0 z-10 flex min-h-screen flex-col justify-center overflow-visible  bg-zinc-900 px-5 py-12 text-white sm:px-8 md:px-12 lg:px-16 lg:py-10"
    >

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-10 flex w-full max-w-7xl flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-yellow" />
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.35em] text-yellow">
              Moments worth remembering
            </p>
          </div>

          <h2 className="text-5xl font-black leading-[0.9] tracking-tighter sm:text-6xl lg:text-7xl">
            THE{" "}
            <span className="font-serif font-normal italic text-yellow">
              MEMORY
            </span>
            <br />
            WALL <span className="text-white">.</span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-white md:pb-1">
          A collection of unforgettable moments, friendships,
          celebrations, and experiences from HORIZON.
        </p>
      </div>

      {/* Gallery wall */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-flow-dense grid-cols-2 auto-rows-[95px] gap-5 md:grid-cols-12 md:auto-rows-[clamp(38px,5.5vh,58px)] md:gap-5 lg:gap-6">

          {galleryImages.map((item, index) => (
            <div
              key={item.src}
              className={`group relative min-h-0 ${item.mobile} ${item.position} ${item.rotate} transition-all duration-500 hover:z-20 hover:rotate-0 hover:scale-[1.04]`}
            >
              {/* Wooden frame */}
              <div className="h-full w-full bg-[#967951] p-[5px] shadow-[0_8px_18px_rgba(54,40,22,0.24)] sm:p-2">

                {/* Inner frame */}
                <div className="h-full w-full bg-[#e7d8bf] p-1 sm:p-1.5">

                  {/* Photograph */}
                  <div className="relative h-full w-full overflow-hidden bg-[#c8bca8]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 50vw, 25vw"
                      priority={index < 4}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Subtle vintage overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-amber-900/[0.06] mix-blend-multiply" />
                  </div>
                </div>
              </div>

              {/* Frame edge */}
              <div className="pointer-events-none absolute inset-0 border border-black/15" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
