"use client";

import { useEffect, useRef, useState } from "react";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

const stats = [
  { value: 142, label: "Projects Completed" },
  { value: 6, label: "Honors and Awards" },
  { value: 11, label: "Years Experience" },
  { value: 112, label: "Happy Customers" },
];

function Counter({ end, duration = 2000 }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;

    const observer = new IntersectionObserver(([entry]) => {
      // screen-এ দেখা গেলে তবেই count শুরু হবে
      if (!entry.isIntersecting) return;
      observer.disconnect();

      let start;
      const step = (time) => {
        start ??= time;
        const progress = Math.min((time - start) / duration, 1);
        setCount(Math.round(progress * end));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return <span ref={ref}>{count}+</span>;
}

export default function CounterUp() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 lg:flex lg:justify-between">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p
              className={`${manrope.className} text-4xl font-extrabold tabular-nums text-[#060b12] sm:text-5xl`}
            >
              <Counter end={stat.value} />
            </p>
            <p className="mt-4 text-base font-semibold text-[#424250] sm:text-xl">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}