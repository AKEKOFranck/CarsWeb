"use client";
import { useState } from "react";
import { site, vehicules, prix, theme } from "@/data/site";
import { propre, ouvrir } from "@/lib";

const COULEURS = [["Blanc", "#f4f1ea"], ["Noir", "#1b1c20"], ["Gris", "#8d9096"], ["Bleu", "#23478c"], ["Rouge", "#94202f"]];
const AVEC_PHOTOS = ["suv", "berline", "4x4", "pick-up", "minibus"];
const DECORS = [["Dune", "lagune"], ["Soir doré", "soir"], ["Grand mariage", "mariage"], ["Nuit au Plateau", "nuit"]];
// [nom, symbole affiché sur la scène]
const OPTIONS = [["Chauffeur", "🎩"], ["Siège enfant", "🧸"], ["Décoration mariage", "🎀"], ["Accueil à l’aéroport", "✈️"], ["Wi-Fi à bord", "📶"]];
const ETAPES = ["Véhicule", "Teinte", "Décor", "Services"];

export default function Atelier() {
  const [slug, setSlug] = useState(vehicules[0].slug);
  const [c, setC] = useState(COULEURS[0]);
  const [decor, setDecor] = useState(DECORS[0]);
  const [opts, setOpts] = useState([]);
  const [etape, setEtape] = useState(0);
  const [angle, setAngle] = useState(0);
  const [phares, setPhares] = useState(false);
  const [jours, setJours] = useState(1);
  const v = vehicules.find((x) => x.slug === slug);
  const simulee = AVEC_PHOTOS.includes(slug);
  const photo = simulee ? `/images/${slug}-${c[0].toLowerCase()}.webp` : v.image;
  const basculer = (n) => setOpts((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]));
  const surprise = () => {
    const hasard = (l) => l[Math.floor(Math.random() * l.length)];
    setSlug(hasard(vehicules).slug); setC(hasard(COULEURS)); setDecor(hasard(DECORS));
  };
  const envoyer = () => ouvrir(`Bonjour, voici ma composition chez ${site.nom}\nVéhicule : ${v.nom}\nTeinte souhaitée : ${c[0]}\nOccasion : ${decor[0]}\nDurée : ${propre(jours, 3)} jour(s)\nServices : ${opts.join(", ") || "aucun"}`);
  const petales = decor[1] === "mariage" || opts.includes("Décoration mariage");

  return (
    <section className="atelier">
      <h1>Votre atelier</h1>
      <div className={`plateau ${decor[1]}${phares ? " phares" : ""}`} style={theme(slug)}
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAngle((e.clientX - r.left) / r.width - 0.5); }}>
        {petales && <div className="petales" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${-i * 0.6}s` }} />)}</div>}
        <img key={`${slug}-${c[0]}`} src={photo} alt={`${v.nom} ${simulee ? c[0] : ""}`} style={{ transform: `rotateY(${angle * 30}deg)` }} />
        <ul className="badges">{OPTIONS.filter(([n]) => opts.includes(n)).map(([n, s]) => <li key={n}><span aria-hidden="true">{s}</span> {n}</li>)}</ul>
        <div className="commandes"><button onClick={() => setPhares(!phares)} aria-pressed={phares}>Ambiance phares</button><button onClick={surprise}>Surprenez-moi</button></div>
      </div>

      <div className="pupitre">
        <div className="onglets">{ETAPES.map((n, i) => <button key={n} aria-pressed={i === etape} onClick={() => setEtape(i)}>{i + 1}. {n}</button>)}</div>
        <div className="choix" key={etape}>
          {etape === 0 && vehicules.map((x) => <button key={x.slug} className="vignette" aria-pressed={x.slug === slug} onClick={() => setSlug(x.slug)}><img src={x.image} alt="" loading="lazy" />{x.nom}</button>)}
          {etape === 1 && COULEURS.map((x) => <button key={x[0]} className="teinte" aria-pressed={x === c} onClick={() => setC(x)}><i style={{ background: x[1] }} />{x[0]}</button>)}
          {etape === 2 && DECORS.map((d) => <button key={d[1]} className={`decor ${d[1]}`} aria-pressed={d === decor} onClick={() => setDecor(d)}><span>{d[0]}</span></button>)}
          {etape === 3 && OPTIONS.map(([n, s]) => <button key={n} className="teinte" aria-pressed={opts.includes(n)} onClick={() => basculer(n)}><b aria-hidden="true">{s}</b>{n}</button>)}
        </div>
        {etape === 1 && !simulee && <p>Pour ce modèle, la teinte souhaitée sera confirmée par l’agence.</p>}
        {etape === 1 && simulee && <p>Teinte simulée : la couleur réelle peut différer.</p>}
        {etape < 3 && <button className="btn" onClick={() => setEtape(etape + 1)}>Étape suivante</button>}
      </div>

      <aside className="billet" aria-live="polite">
        <h2>{v.nom}</h2>
        <p>{c[0]}, {decor[0].toLowerCase()}. {opts.length} service{opts.length > 1 ? "s" : ""}.</p>
        <label>Durée : {jours} jour{jours > 1 ? "s" : ""}<input type="range" min="1" max="30" value={jours} onChange={(e) => setJours(+e.target.value)} /></label>
        <p><strong>{v.prix ? `${(v.prix * jours).toLocaleString("fr-FR")} FCFA hors services` : prix(0)}</strong></p>
        <button className="btn" onClick={envoyer}>Envoyer sur WhatsApp</button>
      </aside>
    </section>
  );
}
