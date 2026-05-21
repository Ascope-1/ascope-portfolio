import FadeIn from "@/components/FadeIn";

// ← Remplace ces deux valeurs quand tu es prêt
const EMAIL = "hello@ascope.fr";
const CALENDLY = "https://calendly.com/ton-nom/30min";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">

        {/* ── Header ── */}
        <FadeIn>
          <p className="text-[#993C1D] text-xs tracking-[0.25em] uppercase font-medium mb-4">
            Contact
          </p>
          <h1
            className="font-manrope font-extrabold leading-[1.0] tracking-tight text-white mb-5"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)" }}
          >
            Parlons de
            <br />
            ton projet.
          </h1>
          <p className="text-[#888888] text-lg leading-relaxed mb-16">
            Une question, un projet, une collaboration ?
            Choisis comment tu préfères qu'on se connecte.
          </p>
        </FadeIn>

        {/* ── Blocs ── */}
        <div className="flex flex-col gap-5">

          {/* Email */}
          <FadeIn delay={0.1}>
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center justify-between bg-[#1C1C1C] border border-[#2A2A2A] rounded-2xl px-7 py-6 hover:border-[#993C1D] transition-colors duration-200"
            >
              <div className="flex items-center gap-5">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="text-xs text-[#555555] uppercase tracking-widest mb-1">
                    Email
                  </p>
                  <p className="text-white font-medium text-lg group-hover:text-[#993C1D] transition-colors duration-200">
                    {EMAIL}
                  </p>
                </div>
              </div>
              <span className="text-[#2A2A2A] group-hover:text-[#993C1D] transition-colors duration-200 text-xl">
                →
              </span>
            </a>
          </FadeIn>

          {/* Calendly */}
          <FadeIn delay={0.18}>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-[#993C1D] rounded-2xl px-7 py-6 hover:bg-[#C4513A] transition-colors duration-200"
            >
              <div className="flex items-center gap-5">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-widest mb-1">
                    Appel découverte
                  </p>
                  <p className="text-white font-medium text-lg">
                    Réserver un créneau de 30 min
                  </p>
                </div>
              </div>
              <span className="text-white/50 group-hover:text-white transition-colors duration-200 text-xl">
                →
              </span>
            </a>
          </FadeIn>

        </div>

        {/* ── Note ── */}
        <FadeIn delay={0.26}>
          <p className="mt-10 text-center text-sm text-[#444444]">
            Réponse sous 48h · Basé en France · Missions remote partout
          </p>
        </FadeIn>

      </div>
    </div>
  );
}
