"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { vehicules, theme } from "@/data/site";

const liste = vehicules.filter((v) => v.image);

export default function Showroom({ titre, texte, accueil = false }) {
  const zone = useRef(null);
  const etat = useRef({ cible: 0, pause: false, attente: 0 });
  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);
  const [erreur, setErreur] = useState(false);
  const v = liste[((index % liste.length) + liste.length) % liste.length];
  const aller = (n) => { etat.current.cible = n; etat.current.attente = 0; setIndex(n); };

  useEffect(() => {
    let fini = false, nettoyer = () => {};
    import("three").then((THREE) => {
      const el = zone.current;
      if (fini || !el) return;
      let rendu;
      try { rendu = new THREE.WebGLRenderer({ antialias: true }); } catch { setErreur(true); return; }
      rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.appendChild(rendu.domElement);
      const scene = new THREE.Scene();
      const teintes = liste.map((x) => new THREE.Color(theme(x.slug)["--teinte"]));
      scene.background = teintes[0].clone();
      scene.fog = new THREE.Fog(teintes[0].clone(), 11, 30);
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
      const N = liste.length, pas = (Math.PI * 2) / N, R = 7;
      const couleurs = liste.map((x) => new THREE.Color(theme(x.slug)["--accent"]));
      const neon = new THREE.MeshBasicMaterial({ color: couleurs[0].clone() });
      const ajouter = (objet, x = 0, y = 0, z = 0) => { objet.position.set(x, y, z); scene.add(objet); return objet; };

      // Sol, plateau et anneaux lumineux
      const grille = ajouter(new THREE.GridHelper(60, 40, "#cfeee4", "#8ac4bd"), 0, -0.01);
      const anneaux = [2.3, R - 1.7, R + 1.7].map((r) => {
        const a = ajouter(new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 120), neon), 0, 0.02, r === 2.3 ? R : 0);
        a.rotation.x = Math.PI / 2;
        return a;
      });
      // Arches de néon au fond du garage
      [-12, -16, -20].forEach((z, i) => ajouter(new THREE.Mesh(new THREE.TorusGeometry(9 + i * 1.5, 0.07, 8, 80, Math.PI), neon), 0, 0, z));
      // Poussière lumineuse
      const points = new Float32Array(900).map((_, i) => (i % 3 === 1 ? Math.random() * 8 : (Math.random() - 0.5) * 30));
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(points, 3));
      const poussiere = ajouter(new THREE.Points(geo, new THREE.PointsMaterial({ color: "#e8d5a8", size: 0.04, transparent: true, opacity: 0.6 })));

      // Voitures et leurs reflets
      const chargeur = new THREE.TextureLoader();
      const voitures = liste.map((x) => {
        const groupe = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.05, opacity: 0 });
        const reflet = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
        const plan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
        const miroir = new THREE.Mesh(plan.geometry, reflet);
        groupe.add(plan, miroir);
        scene.add(groupe);
        chargeur.load(x.image, (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          const l = 3.2, h = Math.min((l * t.image.height) / t.image.width, 2);
          const large = (h * t.image.width) / t.image.height;
          plan.scale.set(large, h, 1); plan.position.y = h / 2;
          miroir.scale.set(large, -h, 1); miroir.position.y = -h / 2;
          mat.map = reflet.map = t; mat.needsUpdate = reflet.needsUpdate = true;
          groupe.userData.pret = true;
        });
        return { groupe, mat, reflet };
      });

      const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const souris = { x: 0, y: 0 };
      let depart = null, angle = 0, avant = performance.now(), boucle, visible = true;
      const bouger = (e) => {
        const r = el.getBoundingClientRect();
        souris.x = (e.clientX - r.left) / r.width - 0.5;
        souris.y = (e.clientY - r.top) / r.height - 0.5;
      };
      const appuyer = (e) => { depart = e.clientX; };
      const lacher = (e) => {
        if (depart !== null && Math.abs(e.clientX - depart) > 40) aller(etat.current.cible + (e.clientX < depart ? 1 : -1));
        depart = null;
      };
      el.addEventListener("pointermove", bouger);
      el.addEventListener("pointerdown", appuyer);
      el.addEventListener("pointerup", lacher);
      const taille = () => {
        const { clientWidth: l, clientHeight: h } = el;
        rendu.setSize(l, h);
        camera.aspect = l / h;
        camera.updateProjectionMatrix();
      };
      const obs = new ResizeObserver(taille);
      obs.observe(el);
      const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      vue.observe(el);

      const animer = (t) => {
        boucle = requestAnimationFrame(animer);
        const ecoule = (t - avant) / 1000, dt = Math.min(ecoule, 0.05);
        avant = t;
        if (!visible) return;
        const s = etat.current;
        if (!s.pause && !calme) {
          s.attente += Math.min(ecoule, 0.5);
          if (s.attente > 3.5) aller(s.cible + 1);
        }
        angle += (s.cible * pas - angle) * (1 - Math.exp(-dt * 4));
        const actif = ((s.cible % N) + N) % N;
        neon.color.lerp(couleurs[actif], 1 - Math.exp(-dt * 3));
        scene.background.lerp(teintes[actif], 1 - Math.exp(-dt * 3));
        scene.fog.color.copy(scene.background);
        voitures.forEach(({ groupe, mat, reflet }, i) => {
          const a = i * pas - angle, face = (Math.cos(a) + 1) / 2, avantPlan = Math.max(0, Math.cos(a)) ** 12;
          groupe.position.set(Math.sin(a) * R, 0.05, Math.cos(a) * R);
          groupe.scale.setScalar(1 + avantPlan * 0.35);
          groupe.lookAt(camera.position.x, 0.05, camera.position.z);
          if (groupe.userData.pret) {
            mat.opacity = 0.25 + 0.75 * face ** 3;
            reflet.opacity = 0.2 * face ** 3;
          }
        });
        if (!s.pause) { poussiere.rotation.y += dt * 0.03; anneaux[0].scale.setScalar(1 + Math.sin(t / 500) * 0.04); }
        const recul = Math.max(0, 1.4 - camera.aspect) * 6;
        const flotte = s.pause ? 0 : Math.sin(t / 1800) * 0.25;
        camera.position.x += (souris.x * 4 + flotte - camera.position.x) * 0.05;
        camera.position.y += (3 - souris.y * 1.4 - camera.position.y) * 0.05;
        camera.position.z = 15.6 + recul;
        camera.lookAt(0, el.clientWidth < 700 ? 1.5 : 1.1, 4.5);
        rendu.render(scene, camera);
      };
      camera.position.set(0, 3, 15.6);
      taille();
      boucle = requestAnimationFrame(animer);

      nettoyer = () => {
        cancelAnimationFrame(boucle);
        obs.disconnect(); vue.disconnect();
        el.removeEventListener("pointermove", bouger);
        el.removeEventListener("pointerdown", appuyer);
        el.removeEventListener("pointerup", lacher);
        scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
        grille.dispose();
        rendu.dispose();
        rendu.domElement.remove();
      };
    }).catch(() => setErreur(true));
    return () => { fini = true; nettoyer(); };
  }, []);

  const entete = <div className="showroom-titre"><h1>{titre}</h1>{texte && <p>{texte}</p>}{accueil && <Link className="btn" href="/contact">Demander un devis</Link>}</div>;
  if (erreur) return <div className="entete">{entete}</div>;
  return (
    <section className={accueil ? "showroom" : "showroom bandeau"} style={theme(v.slug)}>
      <div ref={zone} className="showroom-3d" />
      {entete}
      {accueil && <Link key={v.slug} href={`/vehicules/${v.slug}`} className="showroom-nom">{v.nom}</Link>}
      <div className="showroom-actions">
        <button onClick={() => aller(index - 1)} aria-label="Véhicule précédent">‹</button>
        <button onClick={() => { etat.current.pause = !pause; setPause(!pause); }}>{pause ? "Lecture" : "Pause"}</button>
        <button onClick={() => aller(index + 1)} aria-label="Véhicule suivant">›</button>
      </div>
    </section>
  );
}
