import Image from "next/image";
import Link from "next/link";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

// এখানে নিজের নাম আর পরিচয় লিখুন
const name = "Rahat";
const intro="I build fast, responsive, and scalable web applications using React.js, Next.js, Tailwind CSS, and Node.js. Focused on clean JavaScript code, modern UI/UX, and full-stack problem solving. Always learning, building real-world projects, and exploring backend engineering and DevOps.";

export default function Hero() {
  return (
    <section className="w-full bg-white text-[#060b12]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <h1
            className={`${manrope.className} text-4xl font-extrabold leading-tight sm:text-6xl sm:leading-[80px]`}
          >
            👋 Hey there,
            <br />
            It&rsquo;s {name}.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 sm:text-[22px] sm:leading-9">
            {intro}
          </p>

          <Link
            href="/#contact"
            className="mt-12 inline-flex items-center gap-2 rounded-lg bg-[#060b12] px-5 py-3.5 font-semibold text-white transition hover:opacity-80"
          >
            Say Hello <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Image
            src="/hero.jpg"
            alt={name}
            width={896}
            height={1200}
            preload
            className="h-auto w-full max-w-[480px] [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}