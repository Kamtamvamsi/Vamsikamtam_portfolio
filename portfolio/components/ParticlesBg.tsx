"use client";

import Particles from "react-tsparticles";

export default function ParticlesBg() {
  return (
    <Particles
      options={{
        background: {
          color: "#000",
        },
        particles: {
          number: {
            value: 80,
          },
          move: {
            enable: true,
          },
          size: {
            value: 2,
          },
        },
      }}
    />
  );
}   