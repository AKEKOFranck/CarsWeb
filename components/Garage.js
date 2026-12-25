"use client";
import { useState } from "react";
import Link from "next/link";
import { FaArrowLeft, FaUsers, FaGears } from "react-icons/fa6";
import { Photo } from "./Blocs";
import { vehicules, prix, theme } from "@/data/site";

// Lumière qui suit la souris (idée : SpotlightCard de React Bits)
const lumiere = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function Garage() {
  const [v, setV] = useState(null);
  return (
    <section className="garage">
      <h2>Nos véhicules à louer à Abidjan</h2>
      {v ? (
        <div key={v.slug} className="zoom" style={theme(v.slug)}>
          <button className="retour" onClick={() => setV(null)}><FaArrowLeft /> Revenir au garage</button>
          <div className="auto"><Photo v={v} /></div><span className="barre" />
          <h2>{v.nom}</h2><p>{v.usage}</p>
          <p><FaUsers /> {v.places} places <FaGears /> {v.boite}. {prix(v.prix)}.</p>
          <Link className="btn" href={`/vehicules/${v.slug}`}>Réserver ce véhicule</Link>
        </div>
      ) : (
        <div className="mur">
          {vehicules.map((x, n) => (
            <button key={x.slug} className="box" style={{ ...theme(x.slug), animationDelay: `${n * 90}ms` }} onMouseMove={lumiere} onClick={() => setV(x)}>
              <Photo v={x} /><span className="barre" /><span>{x.nom}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
