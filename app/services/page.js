import Entete from "@/components/Entete";
import { Liste, Ambiances } from "@/components/Blocs";
import { services, conditions, ambiances } from "@/data/site";

export const metadata = { title: "Location avec chauffeur et transfert aéroport", description: "Location avec ou sans chauffeur, transfert aéroport, longue durée et événements à Abidjan.", alternates: { canonical: "/services" } };
export default function Page() {
  return (<><Entete auto="mercedes-sprinter" titre="Nos services de location" texte="Avec chauffeur, à l’aéroport ou pour vos événements." /><Ambiances items={ambiances} /><Liste titre="Selon votre besoin" items={services} /><Liste titre="Conditions" items={conditions} /></>);
}
