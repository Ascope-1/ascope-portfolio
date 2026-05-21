"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

// ─── Data ────────────────────────────────────────────────────────────────────

const offers = [
  {
    tag: "Basique",
    name: "La vidéo clé en main",
    description: "Pour tester sans engagement. Tu enregistres, on livre.",
    price: "1 000 €",
    per: "par vidéo",
    delay: "7 jours après réception de l'enregistrement",
    cta: "Démarrer",
    ctaHref: "/contact",
    variant: "basic" as const,
    includesHeader: null,
    items: [
      {
        title: "1 vidéo YouTube long format (10–20 min)",
        detail: "script structuré à partir de tes notes brutes, montage soigné, sous-titres",
      },
      {
        title: "1 miniature optimisée SEO",
        detail: "cohérente avec ta charte graphique",
      },
      {
        title: "Calendrier de publication du mois",
        detail: "dates, sujets, ordre de priorité livré en Google Sheet",
      },
      {
        title: "Suivi des versions via Notion dédié",
        detail: "V1, retours, V2 finale, zéro email perdu",
      },
    ],
  },
  {
    tag: "⭐ Recommandée",
    name: "Le système de contenu",
    description: "Un mois de contenu complet sur 3 plateformes. Zéro friction.",
    price: "1 500 €",
    per: "/ mois",
    delay: "7 jours après réception de l'enregistrement",
    cta: "Choisir cette offre",
    ctaHref: "/contact",
    variant: "recommended" as const,
    includesHeader: "Tout le Basique, plus :",
    items: [
      {
        title: "3 formats courts déclinés (Reels + TikTok)",
        detail: "extraits de la vidéo longue, zéro travail supplémentaire de ta part",
      },
      {
        title: "Légendes + hashtags rédigés pour chaque post",
        detail: null,
      },
      {
        title: "Calendrier éditorial 4 semaines avec rappels automatiques",
        detail: "tu reçois un message le jour J, plus d'excuse pour ne pas publier",
      },
      {
        title: "Automatisation des relances enregistrement",
        detail: "si tu n'as pas envoyé tes rushs dans les délais, on te relance automatiquement",
      },
    ],
  },
  {
    tag: "Premium",
    name: "Le tout-en-un",
    description: "Tu parles 45 min par mois. On gère absolument tout le reste.",
    price: "2 500 €",
    per: "/ mois",
    delay: "7 jours par vidéo après réception de l'enregistrement",
    cta: "Accéder au Premium",
    ctaHref: "/contact",
    variant: "premium" as const,
    includesHeader: "Tout le Recommandée, plus :",
    items: [
      {
        title: "2 vidéos longues format par mois",
        detail: "double la cadence sans doubler ton temps",
      },
      {
        title: "Recherche des sujets et angles SEO du mois suivant",
        detail: "tu n'as plus jamais à te demander de quoi parler",
      },
      {
        title: "Script complet rédigé et validé avant enregistrement",
        detail: "tu lis, tu enregistres, c'est fait",
      },
      {
        title: "Rapport mensuel de performance",
        detail: "vues, rétention, commentaires analysés + recommandations",
      },
      {
        title: "Planning éditorial 3 mois glissants",
        detail: null,
      },
      {
        title: "1 appel stratégique mensuel de 30 min",
        detail: "pour ajuster la direction éditoriale ensemble",
      },
    ],
  },
] as const;

// ─── Card styles ─────────────────────────────────────────────────────────────

const styles = {
  basic: {
    card: "bg-[#1C1C1C] border border-[#2A2A2A]",
    tag: "bg-[#242424] text-[#888888] border border-[#2A2A2A]",
    price: "text-[#FAF7F5]",
    per: "text-[#555555]",
    divider: "border-[#2A2A2A]",
    includesHeader: "text-[#555555]",
    check: "text-[#993C1D]",
    itemTitle: "text-[#FAF7F5]",
    itemDetail: "text-[#555555]",
    delayText: "text-[#444444]",
    cta: "border border-[#2A2A2A] text-[#888888] hover:border-[#993C1D] hover:text-white",
  },
  recommended: {
    card: "bg-[#993C1D] shadow-2xl shadow-[#993C1D]/40",
    tag: "bg-white/15 text-white",
    price: "text-white",
    per: "text-white/60",
    divider: "border-white/20",
    includesHeader: "text-white/55",
    check: "text-white",
    itemTitle: "text-[#FAF7F5]",
    itemDetail: "text-white/60",
    delayText: "text-white/40",
    cta: "bg-[#FAF7F5] text-[#993C1D] hover:bg-white font-semibold",
  },
  premium: {
    card: "bg-[#1C1C1C] border border-[#F0997B]/25",
    tag: "bg-[#F0997B]/12 text-[#F0997B]",
    price: "text-[#F0997B]",
    per: "text-[#555555]",
    divider: "border-[#F0997B]/20",
    includesHeader: "text-[#F0997B]/55",
    check: "text-[#F0997B]",
    itemTitle: "text-[#FAF7F5]",
    itemDetail: "text-[#555555]",
    delayText: "text-[#444444]",
    cta: "bg-[#F0997B] text-[#1C1C1C] hover:bg-[#F0997B]/90 font-semibold",
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Services() {
  return (
    <div className="pt-32 pb-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Header ── */}
        <FadeIn>
          <div className="text-center mb-20">
            <h1
              className="font-manrope font-extrabold leading-[1.05] tracking-tight text-white mb-6"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}
            >
              Tu enregistres.{" "}
              <span className="text-[#993C1D]">On s'occupe du reste.</span>
            </h1>
            <p className="text-[#888888] text-lg max-w-2xl mx-auto leading-relaxed">
              Trois formules adaptées à où tu en es dans ta création de contenu
              — de la première vidéo au système éditorial complet.
            </p>
          </div>
        </FadeIn>

        {/* ── Cards ── */}
        <div className="grid lg:grid-cols-3 gap-5 items-start">
          {offers.map((offer, i) => {
            const s = styles[offer.variant];
            const isRec = offer.variant === "recommended";

            return (
              <FadeIn key={offer.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`rounded-3xl p-8 flex flex-col gap-7 ${s.card} ${
                    isRec ? "lg:-translate-y-5" : ""
                  }`}
                >
                  {/* Tag */}
                  <span
                    className={`self-start text-xs font-medium px-3 py-1 rounded-full ${s.tag}`}
                  >
                    {offer.tag}
                  </span>

                  {/* Title + description */}
                  <div className="space-y-2">
                    <h2
                      className="font-manrope font-extrabold text-white leading-tight"
                      style={{ fontSize: "clamp(1.35rem, 2.2vw, 1.6rem)" }}
                    >
                      {offer.name}
                    </h2>
                    <p className={`text-sm leading-relaxed ${isRec ? "text-white/75" : "text-[#888888]"}`}>
                      {offer.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div>
                    <div
                      className={`font-manrope font-extrabold leading-none ${s.price}`}
                      style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)" }}
                    >
                      {offer.price}
                    </div>
                    <div className={`text-sm mt-1.5 ${s.per}`}>{offer.per}</div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={offer.ctaHref}
                    className={`block text-center py-3 rounded-full text-sm font-medium transition-all duration-200 ${s.cta}`}
                  >
                    {offer.cta}
                  </Link>

                  {/* Divider */}
                  <div className={`border-t ${s.divider}`} />

                  {/* Features */}
                  <div className="space-y-4">
                    {offer.includesHeader && (
                      <p className={`text-xs uppercase tracking-widest font-medium ${s.includesHeader}`}>
                        {offer.includesHeader}
                      </p>
                    )}
                    <ul className="space-y-3.5">
                      {offer.items.map((item) => (
                        <li key={item.title} className="flex gap-3 items-start">
                          <span className={`mt-0.5 flex-shrink-0 text-sm font-bold ${s.check}`}>
                            ✓
                          </span>
                          <div>
                            <p className={`text-sm font-medium leading-snug ${s.itemTitle}`}>
                              {item.title}
                            </p>
                            {item.detail && (
                              <p className={`text-xs mt-0.5 leading-snug ${s.itemDetail}`}>
                                {item.detail}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Delay */}
                  <p className={`text-xs ${s.delayText}`}>
                    Délai : {offer.delay}
                  </p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>

        {/* ── Garantie ── */}
        <FadeIn delay={0.1}>
          <div className="mt-16 bg-[#1C1C1C] border border-[#2A2A2A] rounded-3xl p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#993C1D]/15 flex items-center justify-center text-xl">
              🛡️
            </div>
            <div>
              <h3
                className="font-manrope font-extrabold text-white mb-3"
                style={{ fontSize: "clamp(1.2rem, 2vw, 1.4rem)" }}
              >
                Engagement qualité Ascope
              </h3>
              <p className="text-[#888888] leading-relaxed">
                Si la première vidéo livrée ne te convient pas, on la refait
                entièrement sans frais supplémentaires. Tu ne payes que ce qui
                te satisfait.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* ── Note de bas de page ── */}
        <FadeIn delay={0.15}>
          <p className="mt-10 text-center text-sm text-[#444444] max-w-lg mx-auto leading-relaxed">
            Tu hésites entre deux offres ?{" "}
            <span className="text-[#666666]">
              Commence par le Basique — la plupart de nos clients passent au
              Recommandé après la première vidéo.
            </span>
          </p>
        </FadeIn>

      </div>
    </div>
  );
}
