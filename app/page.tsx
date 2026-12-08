import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white">

      {/* Background Campus Image */}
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

      {/* Logo */}
      <header className="absolute w-full left-0 top-0 z-20 p-6 sm:p-10 flex flex-row justify-between items-center">
        <Image
          src="/images/bcrec-logo.png"
          alt="BCREC Logo"
          width={180}
          height={60}
          priority
          className="h-auto w-20 object-contain"
        />
        <div className="w-auto bg-amber-300">
          <button className="bg-red-600/90 px-2 py-1 font-black w-auto -rotate-5 cursor-pointer">COMING SOON</button>
        </div>
      </header>

      {/* Center Event Title */}
      <section className="relative z-10 flex flex-1 items-center md:items-start justify-center px-4">
        <div className="flex flex-col md:mt-40 px-2">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-extrabold tracking-tight text-pink-950">
            HORIZON
          </h1>
          <div className="font-black flex items-center justify-start gap-2 font-bold -mt-2 lg:-mt-4">
            <span className="text-2xl sm:text-3xl md:text-4xl text-amber-950">
              2027
            </span>
            <span className="bg-red-600/90 px-3 py-1 text-xl text-white sm:text-2xl md:text-3xl">
              TECH FEST
            </span>
          </div>
          <p className="font-mono font-semibold text-pink-950 text-xl">25-26 February 2027</p>
        </div>
      </section>

    </main>
  );
}
