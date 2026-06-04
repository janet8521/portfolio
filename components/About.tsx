import Image from "next/image";
import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-content px-6 py-[90px]">
      <Reveal as="h2" className="section-title relative mb-3.5 text-center font-display text-[clamp(30px,5vw,44px)] text-burgundy-dark">
        About Me
      </Reveal>

      <div className="mt-8 grid items-center gap-[50px] md:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="relative mx-auto max-w-[340px] md:order-2 md:max-w-none">
          <Image
            src="/profile.jpeg"
            alt="Janet Kyalo"
            width={480}
            height={600}
            priority
            className="aspect-[4/5] w-full rounded-card border-4 border-gold object-cover shadow-card-lg"
          />
        </Reveal>

        <Reveal className="md:order-1">
          <h3 className="mb-4 font-display text-[26px] text-burgundy">
            A passionate developer turning ideas into code.
          </h3>
          <p className="mb-4 text-muted">
            I am a software engineer focused on building clean, efficient and
            scalable applications. I enjoy working across the full stack —
            crafting intuitive interfaces on the front end and robust,
            well-structured logic on the back end.
          </p>
          <p className="mb-4 text-muted">
            I&apos;m currently expanding my expertise in modern full-stack
            workflows, API integration and database design, and I love
            collaborating on projects that make a real impact.
          </p>

          <h4 className="mb-3.5 mt-6 text-[17px] font-semibold text-burgundy-dark">
            Skills &amp; Technologies
          </h4>
          <div className="mb-[26px] flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-burgundy/15 bg-cream px-4 py-[7px] text-sm font-medium text-burgundy-dark transition-colors duration-300 hover:border-burgundy hover:bg-burgundy hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-block rounded-full bg-gold px-[30px] py-[13px] text-[15px] font-semibold text-burgundy-deep transition-all duration-300 hover:-translate-y-[3px] hover:bg-gold-light hover:shadow-[0_8px_20px_rgba(212,175,55,0.35)]"
          >
            Let&apos;s Work Together
          </a>
        </Reveal>
      </div>
    </section>
  );
}
