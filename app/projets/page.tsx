"use client";
import FadeIn from "@/components/FadeIn";

export default function Projets() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-[#993C1D] text-xs tracking-[0.25em] uppercase font-medium mb-4">
            Mon travail
          </p>
          <h1
            className="font-manrope font-extrabold leading-[0.95] tracking-tight text-white mb-20"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)" }}
          >
            Projets
          </h1>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="border border-dashed border-[#2A2A2A] rounded-3xl py-24 px-12 flex flex-col items-center justify-center text-center gap-4">
            <span className="text-2xl">🎬</span>
            <p className="text-[#FAF7F5] font-medium text-lg">
              Cas d'études à venir cette semaine
            </p>
            <p className="text-[#555555] text-sm">Repasse bientôt.</p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
