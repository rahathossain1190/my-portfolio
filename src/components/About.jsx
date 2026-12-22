"use client";

import { useState } from "react";
import Image from "next/image";

// নিজের তথ্য এখানে লিখুন। প্রতিটা string আলাদা paragraph হিসেবে দেখাবে।
const tabs = [
  {
    name: "About me",
    content: [
      "I am a web developer who enjoys turning designs into fast, responsive websites. I work with JavaScript, Next.js and Tailwind CSS.",
      "I like writing clean code and learning something new with every project.",
    ],
  },
  {
    name: "Experience",
    content: ["[Junior Developer], [Upwork], [Year - 2026]"],
  },
  {
    name: "Skills",
    content: ["JavaScript, Typescript, React, Next.js, Tailwind CSS, Node.js"],
  },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="w-full bg-white text-[#424250]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[2fr_3fr]">
        <div className="flex justify-center">
          <Image
            src="/about.png"
            alt="My photo"
            width={896}
            height={1200}
            className="h-auto w-full max-w-105 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2 sm:gap-8">
            {tabs.map((tab, index) => (
              <button
                key={tab.name}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`cursor-pointer rounded-lg px-5 py-3 font-semibold transition ${
                  active === index
                    ? "bg-neutral-100 text-[#060b12]"
                    : "hover:text-[#060b12]"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-64 space-y-8 px-5 text-lg leading-8">
            {tabs[active].content.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <a
            href="/cv.pdf"
            download
            className="ml-5 mt-8 inline-block rounded-lg bg-[#060b12] px-7 py-4 font-semibold text-white transition hover:opacity-80"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}