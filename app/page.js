import Vitrine, { Sorties } from "@/components/Vitrine";
import { Liste, Faq } from "@/components/Blocs";
import { etapes, faq } from "@/data/site";

export const metadata = { alternates: { canonical: "/" } };
export default function Accueil() {
  return (<><Vitrine etapes={<Liste titre="Comment réserver" items={etapes} />} /><Sorties /><Faq items={faq} /></>);
}
