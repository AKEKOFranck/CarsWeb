import Link from "next/link";
import { FaWhatsapp, FaPhone, FaLocationDot, FaClock, FaEnvelope } from "react-icons/fa6";
import { site } from "@/data/site";
import Panier from "@/components/Selection";
import "@fontsource/big-shoulders-display/900";
import "@fontsource/permanent-marker";
import "@fontsource-variable/jost";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Location de voiture à Abidjan | ${site.nom}`, template: `%s | ${site.nom}` },
  description: site.description,
  openGraph: { type: "website", locale: "fr_CI", siteName: site.nom },
};
const ld = { "@context": "https://schema.org", "@type": "AutoRental", name: site.nom, url: site.url, telephone: site.telephone, email: site.email, description: site.description, address: { "@type": "PostalAddress", streetAddress: site.adresse, addressLocality: "Abidjan", addressCountry: "CI" } };

export default function Layout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <header><Link href="/" className="marque">{site.logo ? <img src={site.logo} alt={site.nom} /> : site.nom}</Link>
          <nav>{site.menu.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav><Panier /></header>
        <main>{children}</main>
        <footer><p className="marque">{site.nom}</p>
          <p><FaLocationDot /> {site.adresse}<br /><FaClock /> {site.horaires}</p>
          <p><FaPhone /> {site.telephone}<br /><FaEnvelope /> {site.email}</p></footer>
        <a className="flottant" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp"><FaWhatsapp /></a>
      </body>
    </html>
  );
}
