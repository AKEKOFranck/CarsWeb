import Entete from "@/components/Entete";
import { Liste } from "@/components/Blocs";
import { etapes, site } from "@/data/site";

export const metadata = { title: "Notre agence à Abidjan", alternates: { canonical: "/agence" } };
export default function Page() {
  return (<><Entete auto="lexus-lx" titre="L’agence" /><div className="bloc"><p>Racontez ici votre histoire, votre équipe et la façon dont vous entretenez vos véhicules.</p><p>{site.adresse}. {site.horaires}.</p></div><Liste titre="Notre façon de travailler" items={etapes} /></>);
}
