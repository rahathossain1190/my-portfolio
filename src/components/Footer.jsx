import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaDribbble } from "react-icons/fa";

const links = [
  { name: "Project", href: "/#project" },
  { name: "Behance", href: "https://www.behance.net" },
  { name: "Dribbble", href: "https://dribbble.com" },
  { name: "Blog", href: "/#blog" },
];

// নিজের profile link দিন
const socials = [
  { name: "Facebook", href: "https://www.facebook.com", Icon: FaFacebookF },
  { name: "Instagram", href: "https://www.instagram.com", Icon: FaInstagram },
  { name: "Twitter", href: "https://x.com", Icon: FaTwitter },
  { name: "LinkedIn", href: "https://www.linkedin.com", Icon: FaLinkedinIn },
  { name: "Dribbble", href: "https://dribbble.com", Icon: FaDribbble },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 py-10 md:flex-row">
        <ul className="flex flex-wrap justify-center gap-12">
          {links.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="text-[#424250] transition hover:text-[#060b12]">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex gap-5">
          {socials.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-neutral-200/70 text-xl text-[#060b12] transition hover:bg-[#060b12] hover:text-white"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}