"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import ThreeScene from "./ThreeScene";
import ParticlesBg from "./ParticlesBg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">

      <div className="absolute inset-0 z-0">
        <ParticlesBg />
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center relative z-10 max-w-7xl">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-6xl font-bold leading-tight">
            Hi, I'm
            <span className="text-cyan-400">
              {" "}Vamsi Kamtam
            </span>
          </h1>

          <div className="text-2xl mt-6 text-gray-300">
            <Typewriter
              words={[
                "AI Engineer",
                "Python Developer",
                "ML Enthusiast",
                "Researcher",
              ]}
              loop
              cursor
            />
          </div>

          <p className="mt-6 text-gray-400">
            Building intelligent AI systems and futuristic applications.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/resume.pdf"
              download
              className="bg-cyan-500 px-6 py-3 rounded-xl"
            >
              Resume
            </a>

            <a
              href="#contact"
              className="border px-6 py-3 rounded-xl"
            >
              Contact
            </a>
          </div>
        </motion.div>

        <ThreeScene />
      </div>
    </section>
  );
}