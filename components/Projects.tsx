import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-[90px]">
      <div className="mx-auto max-w-content px-6">
        <Reveal as="h2" className="section-title relative mb-3.5 text-center font-display text-[clamp(30px,5vw,44px)] text-burgundy-dark">
          Projects
        </Reveal>
        <Reveal as="p" className="mb-[50px] text-center text-muted">
          A selection of things I&apos;ve built.
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-[30px]">
          {projects.map(({ title, description, tags, demo, code, Icon }) => (
            <Reveal
              key={title}
              className="flex flex-col rounded-card border-t-4 border-gold bg-cream p-[34px_30px] shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg"
            >
              <div className="mb-[18px] grid h-14 w-14 place-items-center rounded-xl bg-burgundy text-2xl text-gold">
                <Icon />
              </div>
              <h3 className="mb-2.5 font-display text-[22px] text-burgundy-dark">
                {title}
              </h3>
              <p className="mb-[18px] flex-grow text-muted">{description}</p>

              <div className="mb-[18px] flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-burgundy/10 px-3 py-1 text-xs text-burgundy"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-5">
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-1.5 text-sm font-semibold text-burgundy transition-colors hover:text-gold"
                >
                  <FaArrowUpRightFromSquare /> Live Demo
                </a>
                <a
                  href={code}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-1.5 text-sm font-semibold text-burgundy transition-colors hover:text-gold"
                >
                  <FaGithub /> Code
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
