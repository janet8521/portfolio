"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed bottom-7 right-7 z-[900] grid h-12 w-12 place-items-center rounded-full bg-gold text-burgundy-deep shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-gold-light ${
        show
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-5 opacity-0"
      }`}
    >
      <FaArrowUp />
    </a>
  );
}
