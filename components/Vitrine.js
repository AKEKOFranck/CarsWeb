"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Graff, Rubans } from "./Rue";
import { useSelection } from "./Selection";
import { vehicules, prix, theme } from "@/data/site";

const FILTRES = {
  Tout: null,
  Ville: ["citadine", "berline", "suv", "kia-sportage"],
  Prestige: ["lexus-lx", "lamborghini-urus", "rolls-royce-phantom", "suv-sport"],
  "Pistes et chantiers": ["4x4", "pick-up", "renault-duster", "ford-ranger"],
  Groupes: ["minibus", "mercedes-sprinter"],
};
export default function Vitrine({ etapes }) {
  const [slug, setSlug] = useState(vehicules[0].slug);
  const [filtre, setFiltre] = useState("Tout");
  const [sel, basculer] = useSelection();
  const scene = useRef(null);
  const v = vehicules.find((x) => x.slug === slug);
  const choisir = (s) => { setSlug(s); scene.current.scrollIntoView({ block: "nearest" }); };
  const N = vehicules.length, i = vehicules.indexOf(v);
  const aller = (n) => setSlug(vehicules[(n + N) % N].slug);
  return (<>
    <section ref={scene} className="defile" style={theme(v.slug)}>
      <span className="volet" key={`r-${v.slug}`} aria-hidden="true" />
      <div className="podium-defile">
        <Graff />
        <p className="tag" aria-hidden="true">Abidjan roule !</p>
        <h1>Location de voiture à Abidjan</h1>
        <p className="mot" key={v.slug} aria-hidden="true">{[0, 1, 2].map((k) => <span key={k}>{v.nom}</span>)}</p>
        {[-2, -1, 1, 2, 0].map((d) => {
          const x = vehicules[(i + d + N) % N];
          return <button key={x.slug} className="modele" style={{ "--d": d, "--a": Math.abs(d) }} onClick={() => aller(i + d)} aria-label={`Voir ${x.nom}`}><img src={x.image} alt={d ? "" : x.nom} /></button>;
        })}
        <div className="fleches"><button onClick={() => aller(i - 1)}>← Précédent</button><span>{i + 1} sur {N}</span><button onClick={() => aller(i + 1)}>Suivant →</button></div>
      </div>
      <div className="fiche" key={`f-${v.slug}`} aria-live="polite">
        <h2>{v.nom}</h2>
        <p>{v.usage}</p>
        <dl><dt>Places</dt><dd>{v.places}</dd><dt>Boîte</dt><dd>{v.boite}</dd><dt>Tarif</dt><dd>{prix(v.prix)}</dd></dl>
        <button className="btn" onClick={() => basculer(v.slug)}>{sel.includes(v.slug) ? "Retirer de ma sélection" : "Ajouter à ma sélection"}</button>
        <Link href={`/vehicules/${v.slug}`}><u>Voir la fiche et réserver</u></Link>
      </div>
    </section>
    <Rubans />
    {etapes}
    <section className="mur">
      <h2>Tous nos véhicules</h2>
      <p>Choisissez une catégorie, puis touchez un véhicule pour l’afficher en grand.</p>
      <div className="filtres">{Object.keys(FILTRES).map((k) => <button key={k} aria-pressed={k === filtre} onClick={() => setFiltre(k)}>{k}</button>)}</div>
      <div className="etageres">
        {vehicules.filter((x) => !FILTRES[filtre] || FILTRES[filtre].includes(x.slug)).map((x) => (
          <button key={x.slug} className="place" style={theme(x.slug)} aria-pressed={x.slug === slug} onClick={() => choisir(x.slug)}>
            <img src={x.image} alt="" loading="lazy" /><span>{x.nom}</span>
          </button>
        ))}
      </div>
    </section>
  </>);
}

const SORTIES = [
  ["Grand mariage", ["rolls-royce-phantom", "mercedes-sprinter"]],
  ["Voyage à l’intérieur", ["4x4", "pick-up"]],
  ["Rendez-vous d’affaires", ["berline", "lexus-lx"]],
];
export function Sorties() {
  const [sel, basculer] = useSelection();
  return (
    <section className="bloc"><h2>Des sorties toutes prêtes</h2>
      <div className="trio">{SORTIES.map(([nom, slugs]) => {
        const liste = slugs.map((s) => vehicules.find((v) => v.slug === s)).filter(Boolean);
        const manquants = liste.filter((v) => !sel.includes(v.slug));
        return (
          <article key={nom} className="sortie">
            <div>{liste.map((v) => <img key={v.slug} src={v.image} alt={v.nom} loading="lazy" />)}</div>
            <h3>{nom}</h3><p>{liste.map((v) => v.nom).join(" et ")}</p>
            <button className="btn" disabled={!manquants.length} onClick={() => basculer(...manquants.map((v) => v.slug))}>{manquants.length ? "Ajouter les deux" : "Dans ma sélection"}</button>
          </article>
        );
      })}</div>
    </section>
  );
}
