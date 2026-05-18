"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 100,
      duration: 1,
    });
  }, []);

  return (
    <section
      id="about"
      className="py-24 px-6"
      ref={ref}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-xl leading-10 text-gray-400">
          Python Developer and AI/ML enthusiast with experience
          building multimodal AI systems, automation tools,
          and scalable ML pipelines.
        </p>
      </div>
    </section>
  );
}