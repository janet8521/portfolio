import { socials } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-burgundy-deep px-5 py-10 text-center text-cream/70">
      <div className="mb-[18px] flex justify-center gap-6">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener"
            aria-label={label}
            className="text-xl text-cream transition-all duration-300 hover:-translate-y-1 hover:text-gold"
          >
            <Icon />
          </a>
        ))}
      </div>
      <p className="text-sm">
        &copy; {year} Janet Kyalo. All rights reserved.
      </p>
    </footer>
  );
}
