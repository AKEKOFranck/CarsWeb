import { notFound } from "next/navigation";
import { Photo, Liste } from "@/components/Blocs";
import Reservation from "@/components/Reservation";
import { vehicules, conditions, prix, theme } from "@/data/site";

const trouver = async (params) => { const { slug } = await params; return vehicules.find((v) => v.slug === slug); };
export const generateStaticParams = () => vehicules.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const v = await trouver(params);
  return v ? { title: `Location ${v.nom} à Abidjan`, description: `${v.usage} ${v.places} places. Devis sur WhatsApp.`, alternates: { canonical: `/vehicules/${v.slug}` } } : {};
}
export default async function Fiche({ params }) {
  const v = await trouver(params);
  if (!v) notFound();
  return (<>
    <section className="bloc duo"><div className="quai grand" style={theme(v.slug)}><Photo v={v} /></div>
      <div><h1>Location {v.nom} à Abidjan</h1><p>{v.usage}</p><p>{v.places} places, boîte {v.boite.toLowerCase()}.</p><p><strong>{prix(v.prix)}</strong></p></div></section>
    <Liste titre="Documents à prévoir" items={conditions} />
    <section className="bloc"><h2>Réserver</h2><Reservation /></section>
  </>);
}
