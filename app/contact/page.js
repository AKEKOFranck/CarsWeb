import Entete from "@/components/Entete";
import Reservation from "@/components/Reservation";
import { Faq } from "@/components/Blocs";
import { faq, site } from "@/data/site";

export const metadata = { title: "Réserver une voiture", description: "Demandez un devis de location de voiture à Abidjan.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (<><Entete auto="berline" titre="Réserver une voiture" texte="Choisissez, envoyez, prenez la route." /><section className="bloc"><p>Ou appelez le {site.telephone}.</p><Reservation /></section><Faq items={faq} /></>);
}
