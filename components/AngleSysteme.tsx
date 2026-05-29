"use client";

const CSS = `
  .ce-root { font-family: 'DM Sans', sans-serif; color: #1C1C1C; }
  .ce-hero { background: #1C1C1C; border-radius: 16px; padding: 3rem 2.5rem 2.5rem; margin-bottom: 2rem; position: relative; overflow: hidden; }
  .ce-hero::before { content: ''; position: absolute; top: -60px; right: -60px; width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, rgba(153,60,29,0.4) 0%, transparent 70%); }
  .ce-hero::after { content: ''; position: absolute; bottom: -40px; left: 30%; width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, rgba(240,153,123,0.15) 0%, transparent 70%); }
  .ce-tag { display: inline-block; font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #F0997B; border: 0.5px solid rgba(240,153,123,0.4); padding: 4px 12px; border-radius: 20px; margin-bottom: 1.2rem; }
  .ce-hero h1 { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; color: #FAF7F5; margin: 0 0 0.5rem; line-height: 1.2; }
  .ce-hero p { font-size: 15px; color: rgba(250,247,245,0.5); margin: 0 0 2rem; max-width: 520px; }
  .ce-meta { display: flex; gap: 2rem; flex-wrap: wrap; }
  .ce-meta-item { display: flex; flex-direction: column; gap: 2px; }
  .ce-meta-label { font-size: 11px; color: rgba(250,247,245,0.35); text-transform: uppercase; letter-spacing: 0.08em; }
  .ce-meta-value { font-size: 14px; font-weight: 500; color: rgba(250,247,245,0.85); }
  .ce-section { margin-bottom: 1.5rem; }
  .ce-section-title { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #993C1D; margin: 0 0 1rem; display: flex; align-items: center; gap: 8px; }
  .ce-section-title::after { content: ''; flex: 1; height: 0.5px; background: rgba(153,60,29,0.2); }
  .ce-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 1.5rem; }
  .ce-card { background: #FAF7F5; border: 0.5px solid rgba(153,60,29,0.15); border-radius: 12px; padding: 1rem 1.25rem; }
  .ce-card-icon { font-size: 20px; margin-bottom: 8px; color: #993C1D; }
  .ce-card-label { font-size: 11px; color: rgba(28,28,28,0.45); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px; }
  .ce-card-value { font-size: 15px; font-weight: 500; color: #1C1C1C; }
  .ce-card-sub { font-size: 12px; color: rgba(28,28,28,0.45); margin-top: 2px; }
  .ce-block { background: #FAF7F5; border: 0.5px solid rgba(153,60,29,0.15); border-radius: 12px; padding: 1.25rem 1.5rem; margin-bottom: 12px; }
  .ce-block-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .ce-block-num { width: 24px; height: 24px; border-radius: 50%; background: #1C1C1C; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #F0997B; flex-shrink: 0; }
  .ce-block-title { font-size: 14px; font-weight: 500; color: #1C1C1C; }
  .ce-block p { font-size: 13px; color: rgba(28,28,28,0.6); line-height: 1.6; margin: 0; }
  .ce-quote { border-left: 2px solid #993C1D; padding: 0.75rem 1rem; margin: 0; background: rgba(240,153,123,0.08); border-radius: 0 8px 8px 0; }
  .ce-quote p { font-size: 14px; color: #1C1C1C; font-style: italic; line-height: 1.6; margin: 0; }
  .ce-checklist { display: flex; flex-direction: column; gap: 8px; }
  .ce-check-item { display: flex; align-items: flex-start; gap: 10px; font-size: 13px; color: #FAF7F5; line-height: 1.5; }
  .ce-check-icon { color: #993C1D; font-size: 16px; flex-shrink: 0; margin-top: 1px; }
`;

const HTML = `
<div class="ce-root">
  <div class="ce-hero">
    <div class="ce-tag">Cas d'étude · YouTube</div>
    <h1>3 Erreurs fiscales qui coûtent cher aux investisseurs immobiliers</h1>
    <p>Montage long format avec réflexion stratégique complète : hook, plateforme, calendrier, sound design.</p>
    <div class="ce-meta">
      <div class="ce-meta-item"><span class="ce-meta-label">Format</span><span class="ce-meta-value">Long format YouTube</span></div>
      <div class="ce-meta-item"><span class="ce-meta-label">Durée</span><span class="ce-meta-value">2 min 47 sec</span></div>
      <div class="ce-meta-item"><span class="ce-meta-label">Niche</span><span class="ce-meta-value">Finance · Immobilier</span></div>
      <div class="ce-meta-item"><span class="ce-meta-label">Outils</span><span class="ce-meta-value">CapCut · Higgsfield · Pexels</span></div>
    </div>
  </div>

  <div class="ce-section">
    <div class="ce-section-title"><i class="ti ti-target"></i> Choix du hook</div>
    <div class="ce-block">
      <div class="ce-block-head"><div class="ce-block-num">1</div><div class="ce-block-title">Analyse des vidéos performantes</div></div>
      <p>Avant d'écrire le script, j'ai analysé les vidéos finance/immo qui génèrent le plus d'engagement sur YouTube. J'ai identifié que les accroches basées sur la peur de la perte financière surperforment systématiquement dans cette niche.</p>
    </div>
    <div class="ce-quote">
      <p>"En 2025, des milliers d'investisseurs immobiliers perdent des centaines voire des milliers d'euros chaque année. Pas parce qu'ils ont fait de mauvais achats, mais parce qu'ils ont commis trois erreurs évitables."</p>
    </div>
  </div>

  <div class="ce-section">
    <div class="ce-section-title"><i class="ti ti-device-tv"></i> Choix de la plateforme</div>
    <div class="ce-cards">
      <div class="ce-card"><div class="ce-card-icon"><i class="ti ti-brand-youtube"></i></div><div class="ce-card-label">Plateforme choisie</div><div class="ce-card-value">YouTube</div><div class="ce-card-sub">Long format, crédibilité</div></div>
      <div class="ce-card"><div class="ce-card-icon"><i class="ti ti-clock"></i></div><div class="ce-card-label">Durée optimale</div><div class="ce-card-value">2 à 5 min</div><div class="ce-card-sub">Sujet technique dense</div></div>
      <div class="ce-card"><div class="ce-card-icon"><i class="ti ti-users"></i></div><div class="ce-card-label">Cible</div><div class="ce-card-value">Investisseurs</div><div class="ce-card-sub">LMNP, fiscalité, immo</div></div>
    </div>
    <div class="ce-block">
      <p>YouTube permet de traiter un sujet technique en profondeur. Sur la fiscalité immobilière, la durée crédibilise l'expertise, ce que TikTok ou Instagram Reels ne permettent pas. Le format long génère aussi plus de confiance avant un passage à l'acte.</p>
    </div>
  </div>

  <div class="ce-section">
    <div class="ce-section-title"><i class="ti ti-calendar"></i> Calendrier de publication</div>
    <div class="ce-block">
      <div class="ce-block-head"><div class="ce-block-num">1</div><div class="ce-block-title">1 vidéo par semaine</div></div>
      <p>Rythme pensé pour construire une audience régulière tout en restant réalisable. Ce format, voix off + stock footage + textes animés, est 100% reproductible sans rush, ce qui garantit la régularité de publication.</p>
    </div>
  </div>

  <div class="ce-section">
    <div class="ce-section-title"><i class="ti ti-settings"></i> Réflexion technique</div>
    <div class="ce-checklist">
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Fond dégradé animé pour les parties textuelles denses, rendu premium sans b-roll</span></div>
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Titres de section "ERREUR #1 / #2 / #3" animés pour structurer visuellement l'argumentaire</span></div>
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Sound design : whoosh sur les transitions de partie, pop sur les phrases clés, click sur l'appel à l'action</span></div>
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Filtre unifié sur tous les clips pour une cohérence visuelle malgré des sources différentes</span></div>
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Musique chill ambient à 10-15%, présente sans couvrir la voix off</span></div>
      <div class="ce-check-item"><i class="ti ti-circle-check ce-check-icon"></i><span>Disclaimer juridique sobre en fin de vidéo pour la crédibilité et la protection</span></div>
    </div>
  </div>
</div>
`;

export default function AngleSysteme() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700&family=DM+Sans:wght@400;500&display=swap"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css"
      />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: HTML }} />
    </>
  );
}
