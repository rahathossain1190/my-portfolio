import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

const services = [
  {
    title: "Next.js & Node.js",
    color: "from-[#ffb48f] to-[#ea5455]",
    icon: (
      <>
        <path d="M17 3H9a6 6 0 0 0-6 6v10a6 6 0 0 0 6 6h10a6 6 0 0 0 6-6v-8" />
        <path d="M3 16h5c2 0 1.500 4 4.500 4h3c3 0 2.500-4 4.500-4h5" />
        <circle cx="23" cy="6" r="3.500" />
      </>
    ),
  },
  {
    title: "Database & APi",
    color: "from-[#a6d8ff] to-[#0396ff]",
    icon: (
      <>
        <path d="M9 3l12 12-8 8a2 2 0 0 1-3 0l-6-6a2 2 0 0 1 0-3l8-8" />
        <path d="M3 16l18-1" />
        <path d="M24 17s-2.500 3-2.500 4.500a2.500 2.500 0 0 0 5 0C26.500 20 24 17 24 17z" />
        <path d="M4 27h18" />
      </>
    ),
  },
  {
    title: "Deploy",
    color: "from-[#81fbb8] to-[#28c76f]",
    icon: (
      <>
        <path d="M20 3h1a5 5 0 0 1 4 5v12a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-6" />
        <path d="M3 3h14v4l-5 5v5H8v-5L3 7z" />
        <path d="M16 17h6M14 22h8" />
      </>
    ),
  },
];

const description =
 "Full-stack developer focused on Next.js (App Router), React, Tailwind CSS, and Node.js. I build fast, scalable, and SEO-optimized web apps—connecting clean, responsive UIs with reliable server-side APIs and modern JavaScript workflows." ;

export default function Services() {
  return (
    <section id="services" className="w-full bg-white text-[#060b12]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className={`${manrope.className} text-3xl font-extrabold sm:text-5xl`}>
          Provide Services 🛠️
        </h2>

        <div className="mt-16 grid gap-[30px] md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-neutral-200/70 bg-white px-8 py-14 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
            >
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br ${service.color}`}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 30 30"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {service.icon}
                </svg>
              </div>

              <h3 className={`${manrope.className} mt-8 text-[28px] font-extrabold`}>
                {service.title}
              </h3>
              <p className="mt-5 text-lg leading-[30px] text-[#424250]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}