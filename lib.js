import { site } from "@/data/site";
// Nettoie toute saisie : pas de caractères de contrôle ni de formatage WhatsApp, longueur limitée
export const propre = (t, max = 80) => String(t ?? "").replace(/[\p{C}*_~`]/gu, " ").trim().slice(0, max);
export const aujourdhui = () => new Date().toLocaleDateString("en-CA");
export const whatsapp = (texte) => `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(texte.slice(0, 1500))}`;
export const ouvrir = (texte) => window.open(whatsapp(texte), "_blank", "noopener,noreferrer");
