"use client";

import { useState } from "react";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

// দাম ($) এবং email এখানে বদলান
const EMAIL = "you@example.com";
const PRICE_PER_PAGE = 20;

const projectTypes = [
  { name: "Backend Development", price: 300 },
  { name: "Front-end Development", price: 250 },
  { name: "User Experience Design", price: 200 },
  { name: "User interface design", price: 200 },
];

const addons = [
  { name: "Speed Optimization", info: "On Lighthouse, GTmetrix, Pingdom", price: 99 },
  { name: "Headless CMS", info: "Wordpress, Strapi, Prismic etc.", price: 150 },
  { name: "Headless eCommerce", info: "Shopify, Snipcart, Commercelayer", price: 250 },
  { name: "Add Extra Month", info: "Include Extra 1 month of Maintenance", price: 50 },
  { name: "Third Party Tools Integration", info: "Google Analytics, GTM, Facebook Pixel etc.", price: 80 },
];

const benefits = [
  "1 month of free Maintenance",
  "3 Revisions on Feature Updates",
  "Response within 1 Business Day",
  "File upload in hosting server",
];

const card = "rounded-xl border border-neutral-200/70 p-8";

// select করা থাকলে বাদ দেয়, না থাকলে যোগ করে
const toggle = (list, name) =>
  list.includes(name) ? list.filter((item) => item !== name) : [...list, name];

const sum = (items, selected) =>
  items
    .filter((item) => selected.includes(item.name))
    .reduce((total, item) => total + item.price, 0);

export default function Pricing() {
  const [types, setTypes] = useState(["Backend Development"]);
  const [pages, setPages] = useState(15);
  const [extras, setExtras] = useState(["Speed Optimization"]);

  const total = sum(projectTypes, types) + pages * PRICE_PER_PAGE + sum(addons, extras);
  const percent = ((pages - 1) / 49) * 100;
  const pageLabel = pages === 50 ? "50+" : pages;

  const body = [
    `Project type: ${types.join(", ") || "None"}`,
    `Pages: ${pageLabel}`,
    `Extras: ${extras.join(", ") || "None"}`,
    `Estimated cost: $${total}`,
  ].join("\n");
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Project quote")}&body=${encodeURIComponent(body)}`;

  return (
    <section id="pricing" className="w-full bg-white text-[#060b12]">
      <div className={`${manrope.className} mx-auto max-w-6xl px-6 py-20`}>
        <h2 className="text-3xl font-extrabold sm:text-5xl">
          Calculate your pricing 🧮
        </h2>

        <div className={`${card} mt-16`}>
          <h3 className="text-2xl font-bold">Project Type</h3>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:justify-between">
            {projectTypes.map((type) => (
              <label key={type.name} className="flex cursor-pointer items-center gap-3 text-lg text-[#424250]">
                <input
                  type="checkbox"
                  checked={types.includes(type.name)}
                  onChange={() => setTypes(toggle(types, type.name))}
                  className="h-8 w-8 shrink-0 cursor-pointer appearance-none rounded-md border border-[#060b12] bg-neutral-200 bg-clip-content p-1 checked:bg-[#060b12]"
                />
                {type.name}
              </label>
            ))}
          </div>
        </div>

        <div className={`${card} mt-8`}>
          <h3 className="text-2xl font-bold">Pages?</h3>

          <div className="relative mt-8 h-6">
            <div className="absolute inset-0 rounded-full border border-[#060b12]" />
            <div
              className="absolute left-1 top-1 h-4 rounded-full bg-[#060b12]"
              style={{ width: `calc((100% - 8px) * ${percent / 100})` }}
            />
            <div
              className="pointer-events-none absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#060b12] text-sm font-bold text-white ring-1 ring-[#060b12]"
              style={{ left: `calc(22px + (100% - 44px) * ${percent / 100})` }}
            >
              {pageLabel}
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              aria-label="Number of pages"
              className="absolute inset-0 w-full cursor-pointer opacity-0"
            />
          </div>

          <div className="mt-3 flex justify-between text-xl">
            <span>1</span>
            <span>50+</span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={`${card} space-y-8`}>
            {addons.map((addon) => {
              const on = extras.includes(addon.name);
              return (
                <div key={addon.name} className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">{addon.name}</h3>
                    <p className="mt-3 text-lg text-[#424250]">{addon.info}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={addon.name}
                    onClick={() => setExtras(toggle(extras, addon.name))}
                    className={`relative h-4 w-12 shrink-0 cursor-pointer rounded-full ${
                      on ? "bg-[#060b12]" : "bg-neutral-200"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full border-2 border-white bg-[#060b12] ring-1 ring-[#060b12] transition-transform ${
                        on ? "translate-x-5" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <div className={card}>
            <h3 className="text-3xl font-bold">Estimated Costs</h3>
            <p className="mt-6 text-6xl font-extrabold">
              {total}
              <sup className="text-3xl">$</sup>
            </p>

            <hr className="my-8 border-2 border-neutral-200/70" />

            <h4 className="text-2xl font-bold">You will also get</h4>
            <ul className="mt-6 space-y-4 text-lg text-[#424250]">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-green-500 text-xs text-green-500">
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <a
              href={mailto}
              className="mt-10 inline-block rounded-lg bg-[#060b12] px-5 py-4 font-semibold text-white transition hover:opacity-80"
            >
              Send your project quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}