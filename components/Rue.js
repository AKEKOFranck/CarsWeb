"use client";
import { useEffect, useRef } from "react";

// Bombe de peinture : le visiteur tague le mur derrière la voiture
export function Graff() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, zone = c.parentElement, ctx = c.getContext("2d");
    const taille = () => { c.width = zone.clientWidth; c.height = zone.clientHeight; };
    const peindre = (e) => {
      if (e.target.closest(".fleches")) return;
      const r = c.getBoundingClientRect();
      ctx.fillStyle = getComputedStyle(c).color;
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * 6.283, d = Math.random() ** 1.4 * 28;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(e.clientX - r.left + Math.cos(a) * d, e.clientY - r.top + Math.sin(a) * d, 1.8, 1.8);
      }
    };
    const effacer = () => ctx.clearRect(0, 0, c.width, c.height);
    taille();
    zone.addEventListener("pointermove", peindre);
    zone.addEventListener("effacer", effacer);
    addEventListener("resize", taille);
    return () => { zone.removeEventListener("pointermove", peindre); zone.removeEventListener("effacer", effacer); removeEventListener("resize", taille); };
  }, []);
  return (<>
    <canvas ref={ref} className="graff" aria-hidden="true" />
    <button className="effacer" onClick={() => ref.current.parentElement.dispatchEvent(new Event("effacer"))}>Bombez le mur avec la souris. Effacer</button>
  </>);
}

const bande = (mots) => <div>{[0, 1, 2, 3].flatMap((k) => mots.map((m) => <span key={k + m}>{m}</span>))}</div>;
export function Rubans() {
  return (
    <div className="rubans" aria-hidden="true">
      <div className="ruban">{bande(["Cocody", "Plateau", "Marcory", "Yopougon", "Treichville"])}</div>
      <div className="ruban inverse">{bande(["Avec chauffeur", "Sans chauffeur", "Aéroport", "Mariages"])}</div>
    </div>
  );
}
