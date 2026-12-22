"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "Project", href: "/#project" },
  { name: "Behance", href: "https://www.behance.net" },
  { name: "Dribbble", href: "https://dribbble.com" },
  { name: "Blog", href: "/#blog" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1.5">
      <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="2">
          <rect x="1" y="2" width="24" height="4" rx="2" />
          <rect x="5" y="10" width="22" height="4" rx="2" />
          <rect x="9" y="18" width="18" height="4" rx="2" />
        </g>
      </svg>
      <span className="text-3xl font-bold tracking-tight">Quinn</span>
    </Link>
  );
}

function ContactButton({ onClick }) {
  return (
    <Link
      href="/#contact"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg bg-neutral-200/70 px-5 py-2.5 text-sm font-semibold transition hover:bg-neutral-900 hover:text-white"
    >
      Contact me
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="w-full bg-neutral-100 text-neutral-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />

        {/* Desktop menu */}
        <ul className="hidden items-center gap-12 lg:flex">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="text-sm text-neutral-600 transition hover:text-neutral-900"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <ContactButton />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="text-2xl lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col items-start gap-4 px-6 pb-6 lg:hidden">
          {links.map((link) => (
            <Link key={link.name} href={link.href} onClick={close}>
              {link.name}
            </Link>
          ))}
          <ContactButton onClick={close} />
        </div>
      )}
    </header>
  );
}