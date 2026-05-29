"use client";
import FadeIn from "@/components/FadeIn";
import AngleSysteme from "@/components/AngleSysteme";

const studies = [
  {
    num: "01",
    tag: "Long format YouTube",
    title: "3 Erreurs fiscales qui coûtent cher aux investisseurs immobiliers",
    description:
      "Montage long format sur la fiscalité immobilière avec réflexion stratégique complète",
    embedId: "eBLj4CC96gU",
    isShort: false,
    brief:
      "Créateur de contenu finance/immo souhaitant éduquer son audience sur les erreurs fiscales courantes, micro-BIC, LMNP, choix d'emplacement",
    outils: ["CapCut", "Higgsfield", "Pexels"],
    systeme: true,
  },
  {
    num: "02",
    tag: "Format court",
    title: "J'ai acheté un immeuble à 180 000€",
    description: "Format court percutant sur un investissement immobilier",
    embedId: "gvFzu6nOmdA",
    isShort: true,
    brief:
      "Investisseur souhaitant partager son expérience d'achat immobilier de manière impactante",
    outils: ["CapCut", "Pexels"],
    systeme: false,
  },
  {
    num: "03",
    tag: "Carrousel animé",
    title: "Elle a acheté un immeuble à 180 000€, voici les chiffres",
    description:
      "Carrousel animé présentant le cas fictif de Sarah — coûts et cash-flow d'un investissement locatif",
    embedId: "bwbXJqGEXYs",
    isShort: false,
    brief:
      "Agence immobilière souhaitant illustrer la rentabilité d'un investissement locatif avec un cas concret",
    outils: ["CapCut", "Canva"],
    systeme: false,
  },
];

export default function Projets() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">

        {/* ── Header ── */}
        <FadeIn>
          <p className="text-[#993C1D] text-xs tracking-[0.25em] uppercase font-medium mb-4">
            Mon travail
          </p>
          <h1
            className="font-manrope font-extrabold leading-[0.95] tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)" }}
          >
            Projets
          </h1>
          <p className="text-[#555555] text-sm mb-20">
            Cas d'études — réalisations fictives à titre de démonstration
          </p>
        </FadeIn>

        {/* ── Case studies ── */}
        <div className="flex flex-col">
          {studies.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.05}>
              {/* Divider */}
              <div className="h-px bg-[#2A2A2A] mb-16" />

              <div className="mb-16">
                {/* Number + tag */}
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-mono text-sm text-[#993C1D]">{s.num}</span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] text-[#888888]">
                    {s.tag}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className="font-manrope font-extrabold text-white leading-tight mb-3"
                  style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)" }}
                >
                  {s.title}
                </h2>

                {/* Description */}
                <p className="text-[#888888] mb-10">{s.description}</p>

                {/* Video embed */}
                {s.isShort ? (
                  /* Shorts — vertical 9:16 centered */
                  <div className="flex justify-center mb-10">
                    <div className="w-full max-w-[320px] rounded-2xl overflow-hidden bg-[#1C1C1C]">
                      <div className="relative" style={{ paddingBottom: "177.78%" }}>
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${s.embedId}`}
                          title={s.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Regular — 16:9 */
                  <div className="rounded-2xl overflow-hidden bg-[#1C1C1C] mb-10">
                    <div className="relative" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${s.embedId}`}
                        title={s.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      />
                    </div>
                  </div>
                )}

                {/* Brief + Outils */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#555555] mb-3">
                      Brief client fictif
                    </p>
                    <p className="text-[#888888] text-sm leading-relaxed italic border-l-2 border-[#993C1D]/40 pl-4">
                      {s.brief}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#555555] mb-3">
                      Outils
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.outils.map((o) => (
                        <span
                          key={o}
                          className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#993C1D]/10 text-[#F0997B]"
                        >
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Angle système (CS 01 uniquement) ── */}
                {s.systeme && (
                  <div className="mt-10">
                    <p className="text-xs tracking-[0.2em] uppercase text-[#555555] mb-4">
                      Angle système
                    </p>
                    <AngleSysteme />
                  </div>
                )}
              </div>
            </FadeIn>
          ))}

          {/* Final divider */}
          <div className="h-px bg-[#2A2A2A]" />
        </div>

      </div>
    </div>
  );
}
