"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const featured = [
  { title: "Maison Delmotte", category: "Branding", year: "2024" },
  { title: "Mouvement Libre", category: "Motion", year: "2024" },
  { title: "Atelier Novak", category: "Identité visuelle", year: "2023" },
];

const skills = [
  "Montage vidéo YouTube long format",
  "Déclinaison formats courts (Reels, TikTok)",
  "Script et structure éditoriale",
  "Calendrier et suivi de publication",
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="min-h-screen flex flex-col justify-center px-6 pt-16">
        <div className="max-w-7xl mx-auto w-full">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="font-black leading-[1.05] tracking-tight mb-8"
            style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.5rem)" }}
          >
            Tu investis dans
            <br />
            l'immobilier.{" "}
            <span className="text-[#993C1D]">On s'occupe
            <br />
            de ton contenu.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[#888888] text-lg max-w-xl mb-12 leading-relaxed"
          >
            Ascope transforme ton expertise locative en vidéos YouTube qui
            attirent des clients — sans que ça te prenne plus de temps
            qu'un enregistrement.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#993C1D] text-white font-medium rounded-full hover:bg-[#C4513A] transition-all duration-200"
            >
              Voir l'offre ↗
            </Link>
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#2A2A2A] text-white font-medium rounded-full hover:border-[#993C1D] transition-all duration-200"
            >
              Voir un exemple
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Separator ── */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-[#2A2A2A]" />
      </div>

      {/* ── About ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p className="text-[#993C1D] text-xs tracking-[0.2em] uppercase font-medium mb-4">
              À propos
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Une vision créative,
              <br />
              une exécution précise.
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-[#888888] text-lg leading-relaxed mb-6">
              Spécialisée dans la création de contenu vidéo pour les
              investisseurs immobiliers, j'aide les créateurs de la niche
              locative à publier régulièrement sans que ça leur prenne plus de
              temps qu'un simple enregistrement. Mon approche mêle maîtrise
              technique du montage et compréhension profonde de la niche —
              LMNP, SCI, cashflow, je connais ton univers.
            </p>
            <ul className="grid grid-cols-2 gap-3">
              {skills.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-[#888888]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#993C1D] flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* ── Featured projects ── */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[#993C1D] text-xs tracking-[0.2em] uppercase font-medium mb-2">
                  Sélection
                </p>
                <h2 className="text-3xl font-bold">Projets récents</h2>
              </div>
              <Link
                href="/projets"
                className="text-[#888888] text-sm hover:text-white transition-colors duration-200"
              >
                Tout voir →
              </Link>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="group cursor-pointer">
                  <div className="aspect-[4/3] bg-[#1A1A1A] rounded-2xl mb-4 overflow-hidden relative border border-[#2A2A2A]">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#993C1D]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-[#993C1D] transition-colors duration-200">
                        {p.title}
                      </h3>
                      <p className="text-[#888888] text-sm mt-1">{p.category}</p>
                    </div>
                    <span className="text-[#555555] text-xs">{p.year}</span>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-3xl p-12 md:p-20 text-center">
              <p className="text-[#993C1D] text-xs tracking-[0.25em] uppercase font-medium mb-4">
                Votre prochain projet
              </p>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Travaillons
                <br />
                ensemble.
              </h2>
              <p className="text-[#888888] max-w-md mx-auto mb-10 leading-relaxed">
                Une idée, un projet, une collaboration ? Parlons-en et donnons
                vie à votre vision.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#993C1D] text-white font-medium rounded-full hover:bg-[#C4513A] transition-all duration-200"
              >
                Démarrer un projet →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
