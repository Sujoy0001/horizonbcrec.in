"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { RoundedButton } from "@/app/components/ui/Button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "School Level Events", href: "/school-events" },
  { label: "Register", href: "/register" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const isOpen = menuOpenPath === pathname;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <header className="pointer-events-none fixed left-0 top-0 z-20 flex w-full items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-5 lg:px-10 lg:py-6">
        <Link
          href="/"
          aria-label="Horizon 2027 Home"
          onClick={() => setMenuOpenPath(null)}
          className="pointer-events-auto shrink-0"
        >
          <Image
            src="/images/bcrec-logo.png"
            alt="BCREC Logo"
            width={180}
            height={60}
            priority
            className="h-auto w-14 object-contain sm:w-16 lg:w-20"
          />
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto hidden items-center gap-2 md:flex lg:gap-3"
        >
          {navItems.map((item) => (
            <RoundedButton
              key={item.href}
              href={item.href}
              size="sm"
              active={pathname === item.href}
            >
              {item.label}
            </RoundedButton>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="pointer-events-auto md:hidden">
          <RoundedButton
            size="sm"
            active={isOpen}
            ariaExpanded={isOpen}
            ariaControls="mobile-navigation"
            ariaLabel={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpenPath(isOpen ? null : pathname)}
          >
            <span className="inline-flex items-center gap-1.5">
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>{isOpen ? "Close" : "Menu"}</span>
            </span>
          </RoundedButton>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <>
          <div
            aria-hidden
            onClick={() => setMenuOpenPath(null)}
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px] md:hidden"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="fixed inset-x-4 top-20 z-50 flex flex-col gap-2.5 rounded-3xl border-2 border-primary/15 bg-white/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
          >
            {navItems.map((item) => (
              <RoundedButton
                key={item.href}
                href={item.href}
                size="sm"
                active={pathname === item.href}
                className="w-full"
                onClick={() => setMenuOpenPath(null)}
              >
                {item.label}
              </RoundedButton>
            ))}
          </nav>
        </>
      )}
    </>
  );
}
