import Image from "next/image";

export default function Header() {
    return (
        <header className="absolute left-0 top-0 z-20 flex w-full items-center justify-between p-6 sm:p-10">
          <Image
            src="/images/bcrec-logo.png"
            alt="BCREC Logo"
            width={180}
            height={60}
            priority
            className="h-auto w-20 object-contain"
          />

          <div className="w-auto bg-yellow">
            <button className="-rotate-5 cursor-pointer bg-secondary px-2 py-1 font-black">
              COMING SOON
            </button>
          </div>
        </header>
    );
}