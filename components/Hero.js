"use client";
import { useState } from "react";
import Link from "next/link";
import { Photo } from "./Blocs";
import { vehicules, prix, theme } from "@/data/site";

export default function Hero() {
  const [i, setI] = useState(0);
  const v = vehicules[i];
  return (
    <section className="hero" style={theme(v.slug)}>
      <div className="propos"><h1>Location de voiture à Abidjan</h1><p>Avec ou sans chauffeur, pour une journée ou plusieurs mois.</p><Link className="btn" href="/contact">Demander un devis</Link></div>
      <div key={v.slug} className="scene">
        <span className="volet" aria-hidden="true" />
        <span className="geant" aria-hidden="true">{v.nom}</span>
        <div className="auto"><Photo v={v} /></div>
        <p>{v.usage} <Link href={`/vehicules/${v.slug}`}><u>{prix(v.prix)}</u></Link></p>
      </div>
      <div className="choix">{vehicules.map((x, n) => <button key={x.slug} aria-pressed={n === i} onClick={() => setI(n)}>{x.nom}</button>)}</div>
    </section>
  );
}
