import { FaChevronDown } from "react-icons/fa6";
import { socials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <header
      id="home"
      className="hero-bg relative flex min-h-screen flex-col items-center justify-center px-5 pb-16 pt-28 text-center text-white"
    >
      <Reveal className="flex flex-col items-center">
        <p className="mb-2 text-[18px] uppercase tracking-[2px] text-gold">
          Hello, I&apos;m
        </p>
        <h1 className="mb-3.5 font-display text-[clamp(40px,8vw,76px)] font-extrabold leading-[1.1]">
          Janet <span className="text-gold">Kyalo</span>
        </h1>
        <p className="mb-3 text-[clamp(18px,3vw,24px)] font-medium text-cream">
          Software Engineer &amp; Full-Stack Developer
        </p>
        <p className="mb-9 max-w-[560px] text-white/80">
          I build clean, efficient and reliable web applications that solve real
          problems.
        </p>

        <div className="mb-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="inline-block rounded-full border-2 border-transparent bg-gold px-[30px] py-[13px] text-[15px] font-semibold text-burgundy-deep transition-all duration-300 hover:-translate-y-[3px] hover:bg-gold-light hover:shadow-[0_8px_20px_rgba(212,175,55,0.35)]"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-block rounded-full border-2 border-gold bg-transparent px-[30px] py-[13px] text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-[3px] hover:bg-gold hover:text-burgundy-deep"
          >
            Get In Touch
          </a>
        </div>

        <div className="flex gap-[22px]">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener"
              aria-label={label}
              className="text-[22px] text-cream transition-all duration-300 hover:-translate-y-1 hover:text-gold"
            >
              <Icon />
            </a>
          ))}
        </div>
      </Reveal>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="animate-scroll-bounce absolute bottom-7 text-[22px] text-gold"
      >
        <FaChevronDown />
      </a>
    </header>
  );
}
