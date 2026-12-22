import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

// নিজের email দিন
const EMAIL = "rahathossain1190@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-white text-[#060b12]">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className={`${manrope.className} text-3xl font-extrabold leading-tight sm:text-5xl sm:leading-[58px]`}>
          Have a project in mind?
          <br />
          Let&rsquo;s get to work.👋📫
        </h2>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-12 inline-flex items-center gap-2 rounded-lg bg-[#060b12] px-5 py-3.5 font-semibold text-white transition hover:opacity-80"
        >
          Say Hello <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}