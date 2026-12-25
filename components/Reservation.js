"use client";
import { FaWhatsapp } from "react-icons/fa6";
import { vehicules } from "@/data/site";
import { propre, aujourdhui, ouvrir } from "@/lib";

export default function Reservation() {
  const envoyer = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    if (d.get("Retour") < d.get("Départ") || d.get("Départ") < aujourdhui()) return alert("Vérifiez les dates : le retour doit suivre le départ.");
    ouvrir("Demande de location\n" + [...d].map(([k, v]) => `${k} : ${propre(v)}`).join("\n"));
  };
  return (
    <form onSubmit={envoyer}>
      <label>Nom<input name="Nom" required maxLength={60} /></label>
      <label>Véhicule<select name="Véhicule">{vehicules.map((v) => <option key={v.slug}>{v.nom}</option>)}</select></label>
      <label>Départ<input type="date" name="Départ" required /></label>
      <label>Retour<input type="date" name="Retour" required /></label>
      <label>Lieu de prise en charge<input name="Lieu" required maxLength={80} /></label>
      <label>Chauffeur<select name="Chauffeur"><option>Avec</option><option>Sans</option></select></label>
      <button className="btn"><FaWhatsapp /> Envoyer sur WhatsApp</button>
    </form>
  );
}
