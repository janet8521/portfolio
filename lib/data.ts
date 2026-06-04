import type { IconType } from "react-icons";
import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaEnvelope,
  FaTruckFast,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa6";

export const EMAIL = "kyalojanet671@gmail.com";

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
}

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/janke201", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
  { label: "Twitter / X", href: "https://twitter.com/", Icon: FaXTwitter },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: FaEnvelope },
];

export const skills: string[] = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Node.js",
  "Supabase",
  "Git",
  "REST APIs",
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  demo: string;
  code: string;
  Icon: IconType;
}

export const projects: Project[] = [
  {
    title: "Virtus Ledger",
    description:
      "A delivery record logging system integrating the WhatsApp Business API and Supabase for real-time tracking and reporting.",
    tags: ["JavaScript", "Supabase", "WhatsApp API"],
    demo: "#",
    code: "https://github.com/janke201",
    Icon: FaTruckFast,
  },
  {
    title: "EduConnect",
    description:
      "A web platform designed to seamlessly connect students with expert tutors, featuring scheduling and profile matching.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "#",
    code: "https://github.com/janke201",
    Icon: FaGraduationCap,
  },
  {
    title: "Portfolio Website",
    description:
      "This responsive portfolio site, built with Next.js, TypeScript, React and Tailwind CSS — fully mobile-friendly.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demo: "#",
    code: "https://github.com/janke201",
    Icon: FaLaptopCode,
  },
];
