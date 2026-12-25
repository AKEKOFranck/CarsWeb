import Link from "next/link";
import { FaCarSide } from "react-icons/fa6";

export const Photo = ({ v }) => v.image
  ? <img src={v.image} alt={`Location ${v.nom} à Abidjan`} />
  : <FaCarSide className="silhouette" aria-label={`Photo ${v.nom} à venir`} />;
export const Liste = ({ titre, items }) => (
  <section className="bloc"><h2>{titre}</h2>
    <div className="trio">{items.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>
);
export const Faq = ({ items }) => (
  <section className="bloc"><h2>Vos questions</h2>{items.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</section>
);
export const Ambiances = ({ items }) => (
  <section className="bloc ambiances">{items.map(([src, titre, texte, lien]) => (
    <Link key={titre} href={lien} className="ambiance"><img src={src} alt={titre} loading="lazy" /><div><h3>{titre}</h3><p>{texte}</p></div></Link>
  ))}</section>
);
