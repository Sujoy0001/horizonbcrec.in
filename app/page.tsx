import Image from "next/image";
import About from "@/app/components/About";
import Header from "@/app/components/Header";
import Team from "@/app/components/Team"
import Teacher from "@/app/components/Teacher";
import Gallery from "@/app/components/Gallery";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-clip">

      {/* HERO - STAYS PINNED */}
      <section className="sticky top-0 z-0 flex min-h-[90vh] md:min-h-screen w-full flex-col overflow-hidden">

        <Header />

        <div className="absolute inset-x-0 bottom-0 z-0">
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

        
        <section className="relative z-10 flex flex-1 items-center justify-center px-4 md:items-start">
          <div className="flex flex-col px-2 md:mt-40">
            <h1 className="text-6xl font-black tracking-tight text-primary sm:text-7xl md:text-8xl lg:text-9xl">
              HORIZON
            </h1>

            <div className="-mt-2 flex items-center gap-2 font-black lg:-mt-4">
              <span className="text-2xl text-amber sm:text-3xl md:text-4xl">
                2027
              </span>
              <span className="bg-secondary px-3 py-1 text-xl text-white sm:text-2xl md:text-3xl">
                TECH FEST
              </span>
            </div>

            <p className="font-mono text-xl font-semibold text-primary">
              25-26 February 2027
            </p>
          </div>
        </section>
      </section>

      <About />
      <Teacher />
      <Gallery />

      <Team />
      <Contact />
    </main>
  );
}
