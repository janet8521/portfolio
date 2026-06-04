"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id], header[id]")
    );

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offset = 120;
      let current = active;
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - offset) {
          current = section.id;
        }
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <nav
      className={`fixed left-0 top-0 z-[1000] w-full backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "bg-burgundy-deep shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
          : "bg-burgundy-deep/85"
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-[18px]">
        <a
          href="#home"
          onClick={closeMenu}
          className="font-display text-[26px] font-extrabold tracking-wide text-white"
        >
          Janet<span className="text-gold">Kyalo</span>
        </a>

        {/* Desktop + mobile drawer links */}
        <ul
          className={`items-center gap-9 md:flex ${
            open
              ? "fixed right-0 top-0 z-[1100] flex h-screen w-[70%] max-w-[300px] flex-col justify-center gap-8 bg-burgundy-deep shadow-[-10px_0_30px_rgba(0,0,0,0.3)]"
              : "fixed right-[-100%] top-0 flex h-screen w-[70%] max-w-[300px] flex-col justify-center gap-8 bg-burgundy-deep transition-[right] duration-300 md:static md:right-auto md:h-auto md:w-auto md:flex-row md:bg-transparent md:shadow-none"
          }`}
        >
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className={`nav-link relative py-1 text-[15px] font-medium transition-colors md:text-[15px] ${
                    isActive ? "active text-gold" : "text-cream hover:text-gold"
                  } text-lg md:text-[15px]`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hamburger */}
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="z-[1200] flex flex-col gap-[5px] p-1 md:hidden"
        >
          <span
            className={`h-[3px] w-[26px] rounded bg-gold transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-[3px] w-[26px] rounded bg-gold transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-[3px] w-[26px] rounded bg-gold transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>
    </nav>
  );
}
