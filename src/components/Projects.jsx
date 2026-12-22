import Image from "next/image";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

// ছবি বসাতে image-এ path দিন, যেমন: "/projects/project1.png"
const projects = [
  { title: "Discotech Mobile App", category: "Mobile App", image: "/project1.png" },
  { title: "NFT Marketplace Website", category: "Web Template", image: "/project2.png" },
  { title: "Fitness Desktop version", category: "Web Template", image: "/project3.png" },
  { title: "Indonesian birds app exploration", category: "Mobile App", image: "/project4.png", large: true },
  { title: "Indonesian Birds App Exploration", category: "Mobile App", image: "/project5.png", large: true },
];

export default function Projects() {
  return (
    <section id="project" className="w-full bg-white text-[#060b12]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className={`${manrope.className} text-center text-3xl font-extrabold sm:text-5xl`}>
          Latest projects 🌈
        </h2>

        <div className="mt-16 grid gap-[30px] md:grid-cols-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group rounded-2xl border border-neutral-200/70 bg-white p-6 transition duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] ${
                project.large ? "md:col-span-3" : "md:col-span-2"
              }`}
            >
              <div
                className={`relative overflow-hidden rounded-xl bg-neutral-100 ${
                  project.large ? "aspect-[7/5]" : "aspect-[11/8]"
                }`}
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                )}
              </div>

              <h3 className={`${manrope.className} mt-5 text-2xl font-bold`}>
                {project.title}
              </h3>
              <p className="mt-2 text-[#e9636a]">{project.category}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}