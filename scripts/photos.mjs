// Convertit les images de "photos/" en .webp dans "public/images/"
import { readdir, mkdir } from "node:fs/promises";
import { parse, join } from "node:path";
import sharp from "sharp";

await mkdir("public/images", { recursive: true });
const fichiers = (await readdir("photos")).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
if (!fichiers.length) console.log("Aucune image dans le dossier photos.");
for (const f of fichiers) {
  const nom = parse(f).name.trim().toLowerCase().replace(/\s+/g, "-") + ".webp";
  try {
    await sharp(join("photos", f)).rotate().resize({ width: 1200, height: 800, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(join("public/images", nom));
    console.log(f, "->", "/images/" + nom);
  } catch (e) {
    console.error("Impossible de convertir", f, ":", e.message);
  }
}
