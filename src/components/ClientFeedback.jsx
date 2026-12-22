import Image from "next/image";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

// ছবি বসাতে path দিন, যেমন: "/clients/logo1.png"
const logos = ["/paypal.png", "/stripe.png", "/shazam.png", "/volkswagen.png", "/envato.png", "/qiwi.png"];

const feedback = {
  photo: "/client.png", // যেমন: "/clients/client.png"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  name: "Mark Moffat",
  role: "CEO of IFS",
};

export default function ClientFeedback() {
  return (
    <section id="clients" className="w-full bg-[#060b12] text-white">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h3 className="px-4 text-lg font-semibold">Freelance Clients</h3>

        <div className="mt-12 grid grid-cols-3 justify-items-center gap-8 lg:flex lg:justify-between">
          {logos.map((logo, index) => (
            <div
              key={index}
              className={`relative h-20 w-20 sm:h-[120px] sm:w-[120px] ${
                logo ? "" : "rounded-full bg-white/10"
              }`}
            >
              {logo && (
                <Image
                  src={logo}
                  alt={`Client ${index + 1}`}
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              )}
            </div>
          ))}
        </div>

        <hr className="mt-24 border-white/20" />

        <h2 className={`${manrope.className} mt-24 text-3xl font-extrabold sm:text-5xl`}>
          Clients Feedbacks 😍
        </h2>

        <div className="mt-16 flex flex-col gap-10 md:flex-row md:gap-[90px]">
          <div className="relative aspect-[368/432] w-full max-w-[368px] shrink-0 overflow-hidden rounded-2xl bg-white/10 md:w-2/5">
            {feedback.photo && (
              <Image
                src={feedback.photo}
                alt={feedback.name}
                fill
                sizes="368px"
                className="object-cover"
              />
            )}
          </div>

          <figure className={manrope.className}>
            <span aria-hidden="true" className="block h-20 text-9xl leading-none text-white/25">
              &ldquo;
            </span>
            <blockquote className="mt-4 text-xl font-semibold leading-relaxed sm:text-[32px] sm:leading-[44px]">
              {feedback.text}
            </blockquote>
            <figcaption className="mt-10">
              <p className="text-[22px] font-bold">{feedback.name}</p>
              <p className="mt-2 text-sm text-white/40">{feedback.role}</p>
            </figcaption>
        </figure>
        </div>
      </div>
    </section>
  );
}