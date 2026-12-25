"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaXmark } from "react-icons/fa6";
import { site } from "@/data/site";
import Panier from "@/components/Selection";

// En-tête du site : liens en ligne sur grand écran, menu déroulant sous 1024 px
export default function Navigation() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const menu = useRef(null);
  const bouton = useRef(null);
  const actif = (h) => (h === "/" ? chemin === "/" : chemin.startsWith(h));

  useEffect(() => setOuvert(false), [chemin]);

  useEffect(() => {
    if (!ouvert) return;
    const clavier = (e) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    const dehors = (e) => {
      if (!menu.current?.contains(e.target) && !bouton.current?.contains(e.target)) setOuvert(false);
    };
    const large = matchMedia("(min-width: 1025px)");
    const redimension = () => large.matches && setOuvert(false);
    addEventListener("keydown", clavier);
    addEventListener("pointerdown", dehors);
    large.addEventListener("change", redimension);
    return () => {
      removeEventListener("keydown", clavier);
      removeEventListener("pointerdown", dehors);
      large.removeEventListener("change", redimension);
    };
  }, [ouvert]);

  return (
    <header className="entete">
      <Link href="/" className="marque">{site.logo ? <img src={site.logo} alt={site.nom} /> : site.nom}</Link>
      <button ref={bouton} type="button" className="burger" aria-expanded={ouvert} aria-controls="menu" aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOuvert(!ouvert)}>
        {ouvert ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
      </button>
      <nav ref={menu} id="menu" aria-label="Navigation principale" className={ouvert ? "ouvert" : undefined}>
        {site.menu.map(([h, t]) => <Link key={h} href={h} aria-current={actif(h) ? "page" : undefined} onClick={() => setOuvert(false)}>{t}</Link>)}
      </nav>
      <Panier />
    </header>
  );
}
