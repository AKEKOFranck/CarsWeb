"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FaXmark, FaKey } from "react-icons/fa6";
import { vehicules } from "@/data/site";
import { propre, aujourdhui, ouvrir } from "@/lib";

const CLE = "selection";
const lire = () => {
  try { const l = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(l) ? l.filter((s) => vehicules.some((v) => v.slug === s)) : []; }
  catch { return []; }
};
const ecrire = (l) => { try { localStorage.setItem(CLE, JSON.stringify(l)); } catch {} dispatchEvent(new CustomEvent(CLE, { detail: l })); };
export function useSelection() {
  const [l, setL] = useState([]);
  useEffect(() => {
    setL(lire());
    const maj = (e) => setL(e.detail);
    addEventListener(CLE, maj);
    return () => removeEventListener(CLE, maj);
  }, []);
  // bascule chaque véhicule reçu
  return [l, (...slugs) => ecrire(slugs.reduce((a, s) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]), l))];
}

export default function Panier() {
  const [l, basculer] = useSelection();
  const [ouvert, setOuvert] = useState(false);
  const [debut, setDebut] = useState("");
  const [fin, setFin] = useState("");
  const choisis = vehicules.filter((v) => l.includes(v.slug));
  const jours = debut && fin && fin >= debut ? Math.round((new Date(fin) - new Date(debut)) / 864e5) || 1 : 0;
  const total = jours && choisis.every((v) => v.prix) ? choisis.reduce((s, v) => s + v.prix * jours, 0) : 0;
  const envoyer = (e) => {
    e.preventDefault();
    const nom = propre(new FormData(e.target).get("nom"), 60);
    if (!nom || !jours || debut < aujourdhui()) return;
    ouvrir(`Demande de location\nNom : ${nom}\nVéhicules : ${choisis.map((v) => v.nom).join(", ")}\nDu ${debut} au ${fin} (${jours} j)`);
  };
  return (<>
    <button className="panier" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert}><FaKey aria-hidden="true" /> <span className="libelle">Ma sélection</span> <b>{l.length}</b></button>
    {ouvert && (
      <aside className="tiroir" aria-label="Ma sélection" onKeyDown={(e) => e.key === "Escape" && setOuvert(false)}>
        <button className="fermer" onClick={() => setOuvert(false)} aria-label="Fermer"><FaXmark /></button>
        <h2>Ma sélection</h2>
        {!choisis.length ? <p>Ajoutez un véhicule pour préparer votre demande. <Link href="/vehicules" onClick={() => setOuvert(false)}><u>Voir les véhicules</u></Link></p> : (
          <form onSubmit={envoyer}>
            <ul>{choisis.map((v) => <li key={v.slug}>{v.image && <img src={v.image} alt="" />}<span>{v.nom}</span><button type="button" onClick={() => basculer(v.slug)} aria-label={`Retirer ${v.nom}`}><FaXmark /></button></li>)}</ul>
            <label>Nom<input name="nom" required maxLength={60} autoComplete="name" /></label>
            <label>Départ<input type="date" required min={aujourdhui()} value={debut} onChange={(e) => setDebut(e.target.value)} /></label>
            <label>Retour<input type="date" required min={debut || aujourdhui()} value={fin} onChange={(e) => setFin(e.target.value)} /></label>
            <p aria-live="polite">{jours ? `${jours} jour${jours > 1 ? "s" : ""}. ${total ? total.toLocaleString("fr-FR") + " FCFA estimés" : "Tarif sur devis"}.` : "Choisissez vos dates."}</p>
            <button className="btn">Envoyer sur WhatsApp</button>
          </form>
        )}
      </aside>
    )}
  </>);
}
