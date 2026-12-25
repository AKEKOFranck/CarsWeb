import { vehicules } from "@/data/site";

// Bandeau animé : la voiture entre en scène et la route défile
export default function Entete({ titre, texte, auto = "rolls-royce-phantom" }) {
  const v = vehicules.find((x) => x.slug === auto) || vehicules[0];
  return (
    <div className="banniere">
      <div><h1>{titre}</h1>{texte && <p>{texte}</p>}</div>
      <img src={v.image} alt="" />
      <span className="chaussee" aria-hidden="true" />
    </div>
  );
}
