"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaCarSide } from "react-icons/fa6";
import { destinations, vehicules } from "@/data/site";

export default function Route() {
  const [actif, setActif] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActif(+e.target.dataset.i)), { rootMargin: "-45% 0px -45% 0px" });
    ref.current.querySelectorAll("[data-i]").forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);
  return (
    <section className="route">
      <h2>Où allez-vous ?</h2>
      <div className="trajet" ref={ref}>
        <div className="voie" aria-hidden="true"><FaCarSide style={{ top: `${(actif / (destinations.length - 1)) * 90}%` }} /></div>
        {destinations.map(([ville, slug, texte], i) => {
          const v = vehicules.find((x) => x.slug === slug);
          return (
            <article key={ville} data-i={i} className={i === actif ? "etape ici" : "etape"}>
              <h3>{ville}</h3><p>{texte}</p>
              {v && <Link className="btn" href={`/vehicules/${v.slug}`}>Voir : {v.nom}</Link>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
