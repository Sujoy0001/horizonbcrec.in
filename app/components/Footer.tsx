
export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-[#e8dfd2] bg-amber px-5 pt-6 text-[#29251f] sm:px-8 md:px-12">
      {/* Top row */}
      <div className="flex items-end justify-start">
        <p className="font-mono text-sm text-gray-200/70">
          <span>
            © {new Date().getFullYear()} TechFest BCREC. All Rights Reserved.
            Organized by Mayank Manohar & Sujoy Garai.
        </span>
        </p>
      </div>

      {/* Large wordmark */}
      <div className="flex min-h-[40vw] md:min-h-[20vw] items-end justify-end">
        <h2 className="select-none text-right text-[21vw] font-black leading-[0.72] tracking-[-0.05em] text-white sm:text-[16vw] lg:text-[19vw]">
          HORIZON
        </h2>
      </div>
    </footer>
  );
}
