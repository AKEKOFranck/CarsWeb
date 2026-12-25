// INFOS GÉNÉRALES : à remplacer par les vôtres
export const site = {
  nom: "Votre Agence Auto", logo: "", url: "https://cars-web-topaz.vercel.app/",
  whatsapp: "2250700000000", telephone: "+225 07 00 00 00 00", email: "contact@exemple.ci",
  adresse: "Adresse de l’agence, Abidjan", horaires: "Lundi au samedi, 8 h à 18 h",
  description: "Location de voiture à Abidjan avec ou sans chauffeur : citadines, berlines, SUV, 4x4, pick-up et minibus. Devis rapide sur WhatsApp.",
  menu: [["/", "Accueil"], ["/vehicules", "Véhicules"], ["/personnaliser", "Personnaliser"], ["/services", "Services"], ["/agence", "L’agence"], ["/contact", "Réserver"]],
};
// VÉHICULES : prix par jour en FCFA (0 = "Sur devis"). image: "/images/suv.png"
const v = (slug, nom, places, boite, prix, usage, image = "") => ({ slug, nom, places, boite, prix, usage, image });
const catalogue = [
  v("suv", "SUV", 5, "Automatique", 0, "Confortable en ville comme sur les longs trajets. Exemple : Hyundai Tucson ou équivalent.", "/images/suv.webp"),
  v("berline", "Berline", 5, "Automatique", 0, "Pour les rendez-vous d’affaires et les transferts. Exemple : Toyota Corolla ou équivalent.", "/images/berline.webp"),
  v("4x4", "4x4", 7, "Manuelle ou automatique", 0, "Adapté aux pistes et aux voyages à l’intérieur du pays. Exemple : Toyota Land Cruiser ou équivalent.", "/images/4x4.webp"),
  v("citadine", "Citadine", 5, "Manuelle", 0, "Facile à garer et économique pour circuler à Abidjan. Exemple : Kia Picanto ou équivalent.", "/images/citadine.webp"),
  v("pick-up", "Pick-up", 5, "Manuelle", 0, "Pour les chantiers et le transport de matériel. Exemple : Toyota Hilux ou équivalent.", "/images/pick-up.webp"),
  v("minibus", "Minibus", 15, "Manuelle", 0, "Pour les équipes, cérémonies et excursions. Exemple : Toyota Hiace ou équivalent.", "/images/minibus.webp"),
  v("lexus-lx", "Lexus LX", 7, "Automatique", 0, "SUV de prestige pour les invités de marque.", "/images/lexus-lx.webp"),
  v("lamborghini-urus", "Lamborghini Urus", 5, "Automatique", 0, "SUV sportif pour les grandes occasions.", "/images/lamborghini-urus.webp"),
  v("rolls-royce-phantom", "Rolls-Royce Phantom", 5, "Automatique", 0, "Pour les mariages et les cérémonies d’exception.", "/images/rolls-royce-phantom.webp"),
  v("kia-sportage", "Kia Sportage", 5, "Automatique", 0, "Pour la ville et les week-ends.", "/images/kia-sportage.webp"),
  v("renault-duster", "Renault Duster", 5, "Manuelle", 0, "Robuste et pratique, en ville comme sur piste.", "/images/renault-duster.webp"),
  v("suv-sport", "SUV Sport", 5, "Automatique", 0, "Un style affirmé pour vos sorties.", "/images/suv-sport.webp"),
  v("ford-ranger", "Ford Ranger", 5, "Manuelle", 0, "Pour les chantiers et le transport de matériel.", "/images/ford-ranger.webp"),
  v("mercedes-sprinter", "Mercedes Sprinter", 15, "Manuelle", 0, "Pour les équipes et les délégations.", "/images/mercedes-sprinter.webp"),
  // En attente de photo : retirez les // après avoir ajouté l’image
  // v("suv-compact", "SUV compact", 5, "Automatique", 0, "Agile en ville. Exemple : Suzuki Vitara ou équivalent."),
  // v("berline-luxe", "Berline de luxe", 5, "Automatique", 0, "Pour les affaires et les mariages. Exemple : Mercedes Classe E ou équivalent."),
  // v("prado", "SUV de luxe", 7, "Automatique", 0, "Pour les invités de marque. Exemple : Toyota Land Cruiser Prado ou équivalent."),
  // v("monospace", "Monospace", 7, "Manuelle", 0, "Pour les familles. Exemple : Toyota Avanza ou équivalent."),
  // v("minicar", "Minicar", 30, "Manuelle", 0, "Pour les grands groupes. Exemple : Toyota Coaster ou équivalent."),
  // v("utilitaire", "Utilitaire", 2, "Manuelle", 0, "Pour les livraisons. Exemple : Renault Kangoo ou équivalent."),
  // v("compacte", "Compacte", 5, "Manuelle", 0, "Pour les trajets quotidiens. Exemple : Hyundai i20 ou équivalent."),
  // v("berline-eco", "Berline économique", 5, "Manuelle", 0, "Pour rouler à petit budget. Exemple : Suzuki Dzire ou équivalent."),
  // v("crossover", "Crossover", 5, "Automatique", 0, "Pour la ville et les week-ends. Exemple : Kia Seltos ou équivalent."),
  // v("grand-suv", "Grand SUV", 7, "Automatique", 0, "Pour voyager à l’aise. Exemple : Toyota Fortuner ou équivalent."),
  // v("van-vip", "Van VIP", 7, "Automatique", 0, "Pour les délégations. Exemple : Mercedes Classe V ou équivalent."),
  // v("camionnette", "Camionnette", 3, "Manuelle", 0, "Pour les déménagements. Exemple : Hyundai H100 ou équivalent."),
  // v("coupe", "Coupé", 4, "Automatique", 0, "Pour les grandes occasions. Exemple : BMW Série 4 ou équivalent."),
  // v("cabriolet", "Cabriolet", 4, "Automatique", 0, "Pour les mariages et les balades. Exemple : BMW Série 4 Cabriolet ou équivalent."),
  // v("limousine", "Limousine", 8, "Automatique", 0, "Pour les cérémonies. Exemple : Chrysler 300 ou équivalent."),
  // v("electrique", "Électrique", 5, "Automatique", 0, "Pour rouler sans carburant. Exemple : BYD Dolphin ou équivalent."),
  // v("hybride", "Hybride", 5, "Automatique", 0, "Pour consommer moins. Exemple : Toyota RAV4 Hybrid ou équivalent."),
  // v("tout-terrain", "Tout-terrain", 5, "Manuelle", 0, "Pour les pistes difficiles. Exemple : Toyota Land Cruiser 70 ou équivalent."),
  // v("fourgon", "Fourgon", 3, "Manuelle", 0, "Pour les gros volumes. Exemple : Ford Transit ou équivalent."),
  // v("autocar", "Autocar", 50, "Manuelle", 0, "Pour les excursions de groupe. Exemple : Yutong ou équivalent."),
];
export const vehicules = [...new Map(catalogue.map((x) => [x.slug, x])).values()];
export const prix = (n) => (n ? n.toLocaleString("fr-FR") + " FCFA par jour" : "Tarif sur devis");
// Exemples à confirmer avant mise en ligne
export const services = [
  ["Avec chauffeur", "Vous vous laissez conduire pour vos réunions, cérémonies et visites."],
  ["Sans chauffeur", "Vous prenez le volant, sur présentation des documents demandés."],
  ["Transfert aéroport", "Accueil à l’aéroport Félix-Houphouët-Boigny à l’heure convenue."],
  ["Longue durée", "Des formules à la semaine ou au mois pour les entreprises et les missions."],
  ["Mariages et événements", "Un ou plusieurs véhicules pour votre cortège et vos invités."],
  ["Intérieur du pays", "Yamoussoukro, San-Pédro, Bouaké : précisez votre itinéraire."],
];
export const etapes = [["Choisissez", "La catégorie, les dates et le lieu de prise en charge."], ["Recevez le devis", "Nous confirmons le prix et la disponibilité sur WhatsApp."], ["Prenez la route", "Remise des clés ou arrivée du chauffeur."]];
export const conditions = [["Pièce d’identité", "Carte nationale ou passeport en cours de validité."], ["Permis de conduire", "Valide, pour toute location sans chauffeur."], ["Caution", "Montant à préciser selon le véhicule."]];
export const zones = ["Plateau", "Cocody", "Marcory", "Treichville", "Yopougon", "Koumassi", "Port-Bouët", "Riviera", "Bingerville", "Grand-Bassam"];
export const faq = [
  ["Combien coûte une location de voiture à Abidjan ?", "Le prix dépend du véhicule, de la durée, du chauffeur et de l’itinéraire. Demandez un devis."],
  ["Le carburant est-il inclus ?", "Indiquez ici votre règle sur le carburant."],
  ["Puis-je sortir d’Abidjan ?", "Précisez votre trajet à la réservation pour que nous le validions."],
  ["Comment réserver ?", "Remplissez le formulaire : il prépare votre message WhatsApp."],
];

// Couleur de l'affiche d'accueil par véhicule
// Destinations de la section "route" : [ville, véhicule conseillé (slug), texte]
export const destinations = [
  ["Abidjan", "citadine", "Rendez-vous et courses en ville : une voiture facile à garer."],
  ["Grand-Bassam", "berline", "Une sortie au bord de la mer, avec tout le confort."],
  ["Yamoussoukro", "suv", "Un long trajet demande de la place et du calme."],
  ["San-Pédro", "4x4", "Pour aller loin, prenez un véhicule robuste."],
];

// Photos d'ambiance : [image, titre, texte, lien]
export const ambiances = [
  ["/images/chauffeur.webp", "Avec chauffeur", "On vous ouvre la portière, vous profitez du trajet.", "/services"],
  ["/images/mariage.webp", "Mariages", "Une voiture décorée pour votre grand jour.", "/personnaliser"],
  ["/images/abidjan.webp", "Partout à Abidjan", "Du Plateau à Cocody, précisez votre lieu de prise en charge.", "/contact"],
];

// AMBIANCE PAR VÉHICULE : [fond, accent, texte posé sur l'accent]
const themes = {
  "suv": "#7a2436",
  "berline": "#6b3a5b",
  "4x4": "#8a4a2b",
  "citadine": "#9a3b2f",
  "pick-up": "#7d5a2e",
  "minibus": "#5e3550",
  "lexus-lx": "#8a6a35",
  "lamborghini-urus": "#a0701c",
  "rolls-royce-phantom": "#6e1f38",
  "kia-sportage": "#8c2f33",
  "renault-duster": "#8b4a35",
  "suv-sport": "#7b2f55",
  "ford-ranger": "#6d4638",
  "mercedes-sprinter": "#55373f",
};
export const theme = (slug) => ({ "--teinte": themes[slug] || "#7a2436" });
