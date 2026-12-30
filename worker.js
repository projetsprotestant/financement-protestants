const TITRE = "FINANCEMENT DES PROJETS PROTESTANTS";
const EMAIL = "finance.projets@protestant.com";
const WHATSAPP = "+90 535 249 83 03";

const APPELS = [
 {
   id: "FPP-01",
   titre: "Gestion sécurisée des déchets spéciaux, biomédicaux et dangereux",
   slogan: "Protection de la vie & conformité environnementale",
   description: "Un programme destiné à améliorer la gestion des déchets spéciaux, biomédicaux et dangereux dans les structures sanitaires, afin de protéger les patients, les soignants, les communautés et l'environnement.",
   budget: 56000,
   demande: 48500,
   contribution: 7500,
   duree: "12 mois",
   limite: "15 décembre 2026",
   objectifs: [
     "Accompagner 15 structures sanitaires.",
     "Organiser 25 ateliers de sensibilisation et de formation.",
     "Former 250 membres du personnel.",
     "Mettre en place deux unités de traitement des déchets biomédicaux.",
     "Créer un centre de collecte des déchets électroniques."
   ],
   pdf: "https://drive.google.com/file/d/1qvwsWfYuyE6tOvJ04k9LyKJmHmJD7F97/view"
 },
 {
   id: "FPP-02",
   titre: "Gestion communautaire des immondices et économie circulaire urbaine",
   slogan: "Quartiers sains & compassion écologique",
   description: "Un programme de gestion communautaire des déchets ménagers, de pré-collecte, de compostage, de recyclage des plastiques et de sensibilisation des populations.",
   budget: 48500,
   demande: 42000,
   contribution: 6500,
   duree: "12 mois",
   limite: "15 décembre 2026",
   objectifs: [
     "Mobiliser 2 500 ménages.",
     "Former et accompagner 45 collecteurs communautaires.",
     "Impliquer 10 paroisses et établissements scolaires.",
     "Développer la pré-collecte et le tri des déchets.",
     "Promouvoir le compostage et le recyclage des plastiques."
   ],
   pdf: "https://drive.google.com/file/d/1D53YVOzgAaFeWaGZ1fNBNoySs_WOxYkb/view"
 },
 {
    id: "FPP-03",
    titre: "Protection de l'environnement, reboisement et résilience des bassins versants",
    slogan: "Gardiens de la terre et des eaux",
    description: "Un programme de restauration des paysages dégradés, de protection des bassins versants, de reboisement et de promotion de pratiques agricoles et énergétiques durables.",
    budget: 52000,
    demande: 45000,
    contribution: 7000,
    duree: "12 mois, avec suivi sylvicole de 3 ans",
    limite: "15 décembre 2026",
    objectifs: [
      "Restaurer 65 hectares de terres dégradées.",
      "Réduire de 40 % la consommation domestique de bois-énergie.",
      "Produire 55 000 plants dans trois pépinières.",
      "Reboiser et stabiliser 65 hectares avec un taux de survie supérieur à 80 %.",
      "Distribuer 1 200 foyers améliorés.",
      "Former 300 agriculteurs familiaux.",
      "Accompagner 1 800 ménages, 15 groupes de femmes et 12 écoles."
    ],
    pdf: "https://drive.google.com/file/d/1pmzn3fv3nhQhoKJLFAKFYpB4Ieyka7nB/view"
  }
];

const REALISATIONS = [
 "Distribution de vivres d'urgence par véhicules 4x4 : acheminement terrestre de denrées alimentaires de base vers des zones difficiles d'accès afin de soulager immédiatement les foyers menacés par l'insécurité alimentaire.",
 "Soutien direct aux familles dans les églises (enveloppes et cadeaux) : remise organisée d'enveloppes d'appui et de cadeaux utiles aux fidèles et ménages vulnérables.",
 "Secours aux déplacés et personnes affectées par les conflits : accompagnement matériel et humain des populations déracinées par les violences et l'instabilité.",
 "Sécurité alimentaire et appui aux ménages précaires : dotation en rations et ressources essentielles pour permettre aux familles de traverser les périodes de crise.",
 "Assainissement urbain et collecte communautaire des immondices : structuration de brigades locales et équipements de collecte pour assainir les quartiers.",
 "Compostage et valorisation des déchets ménagers : transformation des déchets organiques et recyclables en ressources utiles pour l'agriculture locale.",
 "Protection de l'environnement et reboisement communautaire : plantation d'arbres et protection des sols contre l'érosion.",
 "Promotion des foyers améliorés et réduction de la pression sur le bois : diffusion de solutions de cuisson plus économes pour les familles.",
 "Gestion sécurisée des déchets spéciaux et biomédicaux : amélioration du tri, du confinement et du traitement des déchets sensibles.",
 "Appui sanitaire de proximité et prévention : soutien aux actions de santé communautaire et d'hygiène dans les zones vulnérables.",
 "Autonomisation des jeunes et des femmes par le travail utile : intégration dans des activités concrètes de terrain et de valorisation locale.",
  "Éducation et sensibilisation communautaire : mobilisation des écoles, des jeunes et des communautés autour de l'hygiène et de la responsabilité collective."
];

const MAX_FICHIERS = 5;
const MAX_FICHIER = 4 * 1024 * 1024;
const MAX_TOTAL = 8 * 1024 * 1024;

const TYPES_AUTORISES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg",
  "image/png"
];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function nettoyer(value, max = 5000) {
  return String(value ?? "").trim().slice(0, max);
}

function echapper(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function referenceCandidature() {
  const jour = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const aleatoire = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `FPP-${jour}-${aleatoire}`;
}
async function initialiserDB(db) {
 await db.prepare(`
   CREATE TABLE IF NOT EXISTS fpp_applications (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     reference TEXT UNIQUE NOT NULL,
     call_id TEXT NOT NULL,
     organization TEXT NOT NULL,
     representative TEXT NOT NULL,
     email TEXT NOT NULL,
     telephone TEXT NOT NULL,
     country TEXT,
     city TEXT,
     address TEXT,
     project_title TEXT NOT NULL,
     summary TEXT NOT NULL,
     amount REAL,
     contribution REAL,
     status TEXT NOT NULL DEFAULT 'soumise_en_ligne',
     doc_count INTEGER DEFAULT 0,
     created_at TEXT NOT NULL
   )
 `).run();

    await db.prepare(`
      CREATE TABLE IF NOT EXISTS fpp_documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        application_reference TEXT NOT NULL,
        file_name TEXT NOT NULL,
        mime_type TEXT,
        file_size INTEGER,
        drive_file_id TEXT,
        drive_file_name TEXT,
        created_at TEXT NOT NULL
      )
    `).run();
}

async function envoyerDrive(env, fichier) {
 if (!env.DRIVE_UPLOAD_URL || !env.DRIVE_SECRET) {
   throw new Error("Le service d'archivage Google Drive n'est pas configuré.");
 }

    const reponse = await fetch(env.DRIVE_UPLOAD_URL, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({
      secret: env.DRIVE_SECRET,
      file: {
            name: fichier.name,
            mimeType: fichier.mimeType,
            base64: fichier.base64
        }
      })
    });

    const texte = await reponse.text();
    let resultat;

    try {
      resultat = JSON.parse(texte);
    } catch {
      throw new Error("Réponse invalide du service Google Drive.");
    }

    if (!reponse.ok || !resultat.success || !resultat.fileId) {
      throw new Error(resultat.message || "Échec de l'archivage d'un document.");
    }

    return resultat;
}

async function traiterCandidature(request, env) {
 let data;

    try {
      data = await request.json();
    } catch {
      return json({ success: false, message: "Données de candidature invalides." }, 400);
    }

    const appel = APPELS.find(a => a.id === nettoyer(data.callId, 20));

 if (!appel) {
   return json({ success: false, message: "Veuillez sélectionner un appel à projets valide." }, 400);
 }

    const organization = nettoyer(data.organization, 200);
    const representative = nettoyer(data.representative, 200);
    const email = nettoyer(data.email, 200);
    const telephone = nettoyer(data.telephone, 50);
    const country = nettoyer(data.country, 100);
    const city = nettoyer(data.city, 100);
    const address = nettoyer(data.address, 300);
    const projectTitle = nettoyer(data.projectTitle, 250);
    const summary = nettoyer(data.summary, 5000);
 if (!organization || !representative || !email || !telephone || !projectTitle || !summary) {
   return json({ success: false, message: "Veuillez compléter tous les champs obligatoires." }, 400);
 }

 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
   return json({ success: false, message: "Adresse e-mail du candidat invalide." }, 400);
 }

 if (data.confirmation !== true) {
   return json({
     success: false,
     message: "Vous devez confirmer l'exactitude des informations fournies."
   }, 400);
 }

 const fichiers = Array.isArray(data.files) ? data.files : [];

 if (fichiers.length === 0) {
   return json({
     success: false,
     message: "Veuillez joindre au moins un document à votre candidature."
   }, 400);
 }

 if (fichiers.length > MAX_FICHIERS) {
   return json({
     success: false,
     message: "Vous pouvez joindre au maximum cinq documents."
   }, 400);
 }

 let total = 0;

 for (const f of fichiers) {
  const taille = Number(f.size || 0);
  const type = nettoyer(f.mimeType, 150);
  const nom = nettoyer(f.name, 180);
  const base64 = String(f.base64 || "");

  if (!nom || !base64 || !TYPES_AUTORISES.includes(type)) {
    return json({
      success: false,
      message: "Un document est invalide ou son format n'est pas accepté."
    }, 400);
  }
    if (taille <= 0 || taille > MAX_FICHIER) {
      return json({
        success: false,
        message: "Chaque document doit avoir une taille maximale de 4 Mo."
      }, 400);
    }

    total += taille;
}

if (total > MAX_TOTAL) {
  return json({
    success: false,
    message: "La taille totale des documents ne peut pas dépasser 8 Mo."
  }, 400);
}

if (!env.Db) {
  return json({ success: false, message: "Base de données non configurée." }, 500);
}

try {
  await initialiserDB(env.Db);

    const reference = referenceCandidature();
    const documentsArchives = [];
    const maintenant = new Date().toISOString();

    // Tous les documents doivent être archivés avant la validation de la candidature.
    for (const f of fichiers) {
      const resultat = await envoyerDrive(env, f);

        documentsArchives.push({
          name: nettoyer(f.name, 180),
          mimeType: nettoyer(f.mimeType, 150),
          size: Number(f.size),
          driveFileId: resultat.fileId,
          driveFileName: resultat.fileName || f.name
        });
    }

    await env.Db.prepare(`
     INSERT INTO fpp_applications (
       reference, call_id, organization, representative,
       email, telephone, country, city, address,
       project_title, summary, amount, contribution,
       status, doc_count, created_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    reference,
    appel.id,
    organization,
    representative,
    email,
    telephone,
    country,
    city,
    address,
    projectTitle,
    summary,
    Number(data.amount || 0),
    Number(data.contribution || 0),
    "soumise_en_ligne",
    documentsArchives.length,
    maintenant
  ).run();

  for (const doc of documentsArchives) {
    await env.Db.prepare(`
      INSERT INTO fpp_documents (
        application_reference, file_name, mime_type,
        file_size, drive_file_id, drive_file_name, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(
      reference,
      doc.name,
      doc.mimeType,
      doc.size,
      doc.driveFileId,
      doc.driveFileName,
      maintenant
    ).run();
  }

  return json({
    success: true,
    reference,
    message: "Votre candidature a été officiellement déposée en ligne et enregistrée. Conservez votre numéro de référence."
  });

 } catch (error) {
   return json({
    success: false,
    message: "La candidature n'a pas pu être finalisée. Aucun accusé de dépôt ne peut être délivré pour le moment.",
          detail: error.message
        }, 500);
    }
}

function page() {
 const cartes = APPELS.map(a => `
   <article class="appel">
     <div class="appel-top">
      <span class="code">${echapper(a.id)}</span>
      <span class="date">Date limite : ${echapper(a.limite)}</span>
     </div>
     <h3>${echapper(a.titre)}</h3>
     <p class="slogan">${echapper(a.slogan)}</p>
     <p>${echapper(a.description)}</p>
     <div class="chiffres">
      <div><small>Budget total</small><strong>${a.budget.toLocaleString("fr-FR")} USD</strong></div>
      <div><small>Financement demandé</small><strong>${a.demande.toLocaleString("fr-FR")} USD</strong></div>
      <div><small>Contribution locale</small><strong>${a.contribution.toLocaleString("fr-FR")} USD</strong></div>
     </div>
     <p><strong>Durée :</strong> ${echapper(a.duree)}</p>
     <h4>Objectifs du projet</h4>
     <ul>${a.objectifs.map(o => `<li>${echapper(o)}</li>`).join("")}</ul>
     <a class="pdf" href="${a.pdf}" target="_blank" rel="noopener">Consulter l'appel à projets (PDF)</a>
     <button class="choisir" type="button" data-appel="${a.id}">Déposer une candidature</button>
   </article>
 `).join("");

    const realisations = REALISATIONS.map((r, i) =>
      `<li><strong>${i + 1}.</strong> ${echapper(r)}</li>`
    ).join("");

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#123d2b">
<meta name="description" content="Plateforme de présentation et de dépôt en ligne des candidatures aux appels à projets de Financement des Projets Protestants.">
<title>${TITRE}</title>
<style>
:root{--vert:#123d2b;--vert2:#1d6746;--or:#d6ad58;--clair:#f4f7f3;--texte:#26332b}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Arial,Helvetica,sans-serif;color:var(--texte);background:#f5f7f5;line-height:1.65}
header{background:linear-gradient(130deg,#0d3022,#1c6041);color:white;padding:18px 5% 55px}
.nav{max-width:1150px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap}
.logo{font-size:17px;font-weight:800;letter-spacing:.4px}
nav{display:flex;gap:17px;flex-wrap:wrap}
nav a{color:white;text-decoration:none;font-size:14px}
.hero{max-width:1000px;margin:55px auto 0;text-align:center}
.hero .surtitle{color:#f0d28d;font-weight:bold;letter-spacing:2px}
.hero h1{font-size:clamp(29px,5vw,48px);line-height:1.2;margin:12px 0}
.hero p{max-width:760px;margin:15px auto;color:#e9f1eb}
.btn{display:inline-block;background:var(--or);color:#19271d;padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold}
main{max-width:1150px;margin:auto;padding:25px 18px}
section{padding:42px 0}
h2{color:var(--vert);font-size:28px;margin:0 0 18px}
h3{color:var(--vert);line-height:1.35}
.panel{background:white;border-radius:12px;padding:24px;margin:15px 0;box-shadow:0 3px 15px #162c1810}
.intro{font-size:17px}
.mission{background:#eaf1eb;border-left:5px solid var(--or);padding:17px 20px;border-radius:5px;margin:20px 0}
.domaines{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:13px}
.domaine{background:white;padding:18px;border-radius:9px;border:1px solid #e2e9e3}
.appels{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px}
.appel{background:white;padding:22px;border-radius:12px;box-shadow:0 3px 15px #162c1810;display:flex;flex-direction:column}
.appel-top{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}
.code{background:#e8f1e9;color:#155437;padding:5px 10px;border-radius:20px;font-size:12px;font-weight:bold}
.date{font-size:12px;color:#9b5425;font-weight:bold}
.slogan{color:#98732d;font-weight:bold;margin-top:-8px}
.chiffres{display:grid;gap:8px;background:#f3f6f3;padding:12px;border-radius:8px;margin:12px 0}
.chiffres div{display:flex;justify-content:space-between;gap:10px}
.chiffres small{color:#617066}
.chiffres strong{color:var(--vert)}
.pdf{display:block;text-align:center;color:var(--vert2);font-weight:bold;padding:10px;border:1px solid #cbd9ce;border-radius:6px;text-decoration:none;margin-top:auto}
.choisir{margin-top:10px;background:var(--vert2);color:white;border:0;border-radius:6px;padding:12px;cursor:pointer;font-weight:bold;width:100%}
.realisations{padding-left:22px}
.realisations li{margin:12px 0}
.formulaire{background:white;padding:24px;border-radius:12px;box-shadow:0 3px 15px #162c1810}
.grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.champ{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
.champ label{font-weight:bold;font-size:14px}
input,select,textarea{width:100%;padding:12px;border:1px solid #ccd5ce;border-radius:6px;font:inherit;background:white}
textarea{min-height:120px;resize:vertical}
input:focus,select:focus,textarea:focus{outline:2px solid #9bbda6;border-color:var(--vert2)}
.full{grid-column:1/-1}
.aide{font-size:13px;color:#657268}
.conditions{display:flex;gap:10px;align-items:flex-start;margin:15px 0}
.conditions input{width:auto;margin-top:6px}
.submit{background:var(--vert2);color:white;padding:14px 22px;border:0;border-radius:6px;font-size:16px;font-weight:bold;cursor:pointer;width:100%}
.submit:disabled{opacity:.6;cursor:wait}
#message{display:none;margin-top:20px;padding:18px;border-radius:8px}
#message.success{display:block;background:#e6f5e9;border:1px solid #8fc69a;color:#174c2b}
#message.error{display:block;background:#fff0ed;border:1px solid #e5a69b;color:#8c291c}
.reference{font-size:22px;font-weight:bold;word-break:break-word}
.contact{background:#eaf1eb;border-radius:12px;padding:25px}
.contact a{color:var(--vert2);font-weight:bold}
footer{background:#102c20;color:#e5eee7;text-align:center;padding:28px 15px;font-size:13px}
@media(max-width:650px){.grille{grid-template-columns:1fr}.full{grid-column:auto}
nav{gap:10px}.hero{margin-top:35px}.chiffres div{flex-direction:column;gap:0}}
</style>
</head>
<body>
<header>
  <div class="nav">
   <div class="logo">${TITRE}</div>
   <nav>
     <a href="#accueil">Accueil</a>
     <a href="#apropos">Qui sommes-nous ?</a>
     <a href="#historique">Historique</a>
     <a href="#realisations">Réalisations</a>
     <a href="#appels">Appels à projets</a>
     <a href="#candidature">Candidature</a>
   </nav>
  </div>
  <div class="hero" id="accueil">
   <div class="surtitle">SOLIDARITÉ • DIGNITÉ • TRANSFORMATION</div>
   <h1>${TITRE}</h1>
   <p>Faire mieux vivre. Aider aux changements. Une initiative de solidarité et d'accompagnement des projets communautaires portés par les communautés protestantes en Afrique.</p>
   <a class="btn" href="#appels">Découvrir les appels à projets</a>
 </div>
</header>

<main>
<section id="apropos">
 <h2>Qui sommes-nous ?</h2>
 <div class="panel">
   <p class="intro">La Finance des Projets Protestants s'affirme comme une initiative solidaire, stratégique et visionnaire, portée par un regroupement engagé de pasteurs, de responsables ecclésiaux et de bienfaiteurs chrétiens réunis en Amérique du Nord, notamment au Canada et aux États-Unis.</p>
   <p>Née d'un profond sentiment de fraternité spirituelle et de responsabilité envers le Corps du Christ à travers le monde, cette initiative philanthropique et diaconale a pour vocation première de soutenir, financer et accompagner les projets portés par les communautés protestantes en Afrique, un continent éprouvé par de multiples défis humanitaires, sociaux, économiques et environnementaux.</p>
   <div class="mission"><strong>Devise : « Faire mieux vivre »</strong><br><strong>Mission : « Aider aux changements »</strong></div>
   <p>Son objectif central est de mobiliser des ressources financières, techniques et humaines afin de réduire la faim, les maladies évitables, l'insalubrité, l'exclusion économique et la dégradation du cadre de vie des populations vulnérables.</p>
   <p>Une attention particulière est accordée aux pays touchés par la guerre, les conflits armés et l'instabilité chronique, notamment la République démocratique du Congo. L'approche vise à soutenir les communautés locales, restaurer leur dignité et contribuer à la reconstruction d'un environnement sain et pacifié.</p>
   <p>Les financements ciblent des projets d'intérêt général à fort impact communautaire, bénéficiant à la population sans discrimination et s'appuyant sur l'ancrage local des églises, œuvres et associations protestantes africaines.</p>
 </div>

 <h3>Nos domaines d'intervention</h3>
 <div class="domaines">
   <div class="domaine"><strong>Assainissement et économie circulaire</strong><p>Gestion des immondices, salubrité publique, collecte et valorisation des déchets.</p></div>
   <div class="domaine"><strong>Environnement et climat</strong><p>Reboisement, lutte contre l'érosion, protection des terres agricoles et des sources d'eau.</p></div>
   <div class="domaine"><strong>Santé communautaire</strong><p>Prévention sanitaire et gestion sécurisée des déchets spéciaux et biomédicaux.</p></div>
   <div class="domaine"><strong>Autonomisation socio-économique</strong><p>Éducation, création d'emplois décents et autonomisation des jeunes et des femmes.</p></div>
 </div>
</section>
<section id="historique">
  <h2>Notre historique</h2>
  <div class="panel">
   <p>Tout a commencé en fin de 20ème siècle dans une petite salle paroissiale où quelques chrétiens, touchés par la détresse de voisins éprouvés par la maladie, la pauvreté et les conflits, ont décidé de mettre en commun le peu qu'ils avaient : des sacs de vivres, quelques outils, un peu d'argent et beaucoup de prière.</p>
   <p>Ce geste simple d'entraide fraternelle, né de la conviction que la foi se reconnaît à l'amour actif pour son prochain, a d'abord réconforté des familles isolées dans un seul quartier.</p>
   <p>Peu à peu, l'exemple s'est répandu d'une communauté à l'autre. Des pasteurs, des laïcs et des amis venus d'horizons lointains ont rejoint cet élan, voyant qu'une solidarité bien organisée pouvait non seulement soulager des souffrances urgentes, mais aussi assainir des rues, protéger des terres, soigner des malades et ouvrir des perspectives d'avenir.</p>
   <p>Ce qui n'était au départ qu'un partage discret entre croyants a ainsi franchi les frontières des églises et des pays. Aujourd'hui, cette dynamique d'entraide s'étend progressivement dans le monde, touchant des villages, des villes et des personnes de toutes conditions, portée par une même volonté de faire reculer la souffrance et de bâtir un cadre de vie plus digne pour chacun.</p>
  </div>
</section>

<section id="realisations">
  <h2>Nos réalisations à impact sérieux</h2>
  <div class="panel">
   <p class="intro">Quand la souffrance frappe une famille, une paroisse ou un quartier entier, les promesses abstraites ne suffisent plus : il faut des actes concrets, visibles, dignes et durables. C'est précisément là que se révèle la force de notre action : sur le terrain, auprès de ceux qui attendent un soutien réel.</p>
   <p>Nos réalisations parlent d'elles-mêmes à travers les scènes vécues en République démocratique du Congo et au Soudan, où des équipes portant les gilets FPP, des véhicules 4x4 chargés de vivres acheminés par terre et des remises d'enveloppes et de cadeaux au sein des églises témoignent d'une solidarité qui ne reste pas sur le papier, mais qui arrive jusqu'aux personnes éprouvées.</p>
   <p>Pour un partenaire, un pasteur, un donateur ou une institution qui souhaite investir là où l'impact est palpable, ces actions illustrent une méthode claire : aller au plus près des besoins, soutenir la vie quotidienne et renforcer les communautés locales.</p>
   <h3>12 projets humanitaires qui illustrent notre dynamique d'action</h3>
   <ol class="realisations">${realisations}</ol>
  </div>
</section>

<section id="appels">
 <h2>Appels à projets ouverts</h2>
 <p>Consultez les trois appels à projets, leurs objectifs, leurs budgets et les documents PDF correspondants. Chaque candidature doit être déposée directement sur cette plateforme.</p>
 <div class="appels">${cartes}</div>
</section>

<section id="candidature">
 <h2>Formulaire officiel de candidature en ligne</h2>
 <div class="mission">
  <strong>Important :</strong> le dépôt de candidature s'effectue exclusivement en ligne sur cette plateforme. Les dossiers envoyés par e-mail ou WhatsApp ne constituent pas une candidature officielle. Ces coordonnées sont réservées aux demandes de renseignements complémentaires.
 </div>

 <form id="formCandidature" class="formulaire">
  <div class="grille">
    <div class="champ full">
     <label for="callId">Appel à projets choisi *</label>
     <select id="callId" required>
      <option value="">Sélectionner un appel à projets</option>
      ${APPELS.map(a => `<option value="${a.id}">${a.id} — ${echapper(a.titre)}</option>`).join("")}
     </select>
    </div>

   <div class="champ">
    <label for="organization">Nom de l'église, association ou organisation *</label>
    <input id="organization" required maxlength="200">
   </div>
   <div class="champ">
    <label for="representative">Nom du responsable / représentant *</label>
    <input id="representative" required maxlength="200">
   </div>
   <div class="champ">
    <label for="email">Adresse e-mail du candidat *</label>
    <input id="email" type="email" required maxlength="200">
   </div>
   <div class="champ">
    <label for="telephone">Téléphone du candidat *</label>
    <input id="telephone" type="tel" required maxlength="50">
   </div>
   <div class="champ">
    <label for="country">Pays</label>
    <input id="country" value="République démocratique du Congo">
   </div>
   <div class="champ">
    <label for="city">Ville / territoire</label>
    <input id="city">
   </div>
   <div class="champ full">
     <label for="address">Adresse de l'organisation</label>
     <input id="address">
    </div>
    <div class="champ full">
     <label for="projectTitle">Titre du projet proposé *</label>
     <input id="projectTitle" required maxlength="250">
    </div>
    <div class="champ full">
     <label for="summary">Résumé et description du projet *</label>
     <textarea id="summary" required maxlength="5000" placeholder="Présentez le problème, les bénéficiaires, les activités prévues, les résultats attendus et la manière dont le projet sera réalisé."></textarea>
    </div>
    <div class="champ">
     <label for="amount">Montant sollicité (USD)</label>
     <input id="amount" type="number" min="0" step="0.01">
    </div>
    <div class="champ">
     <label for="contribution">Contribution locale (USD)</label>
     <input id="contribution" type="number" min="0" step="0.01">
    </div>
    <div class="champ full">
     <label for="files">Documents à joindre *</label>
     <input id="files" type="file" multiple required accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png">
     <span class="aide">Maximum 5 documents. PDF, Word, Excel, JPG ou PNG. Maximum 4 Mo par fichier et 8 Mo au total.</span>
    </div>
  </div>

   <label class="conditions">
     <input type="checkbox" id="confirmation" required>
     <span>Je certifie que les informations fournies sont exactes et que je suis autorisé(e) à soumettre cette candidature au nom de mon organisation. Je comprends que le dépôt officiel s'effectue uniquement en ligne sur cette plateforme.</span>
   </label>

  <button type="submit" class="submit" id="boutonEnvoi">Soumettre officiellement ma candidature</button>
  <div id="message" role="status" aria-live="polite"></div>
 </form>
</section>

<section id="contact">
 <h2>Informations complémentaires</h2>
 <div class="contact">
  <p>Pour toute question, précision ou demande de renseignement concernant les appels à projets :</p>
   <p><strong>E-mail :</strong> <a href="mailto:${EMAIL}">${EMAIL}</a></p>
   <p><strong>WhatsApp :</strong> <a href="https://wa.me/905352498303" target="_blank" rel="noopener">${WHATSAPP}</a></p>
   <p class="aide">Ces coordonnées sont réservées aux renseignements complémentaires.
Elles ne servent pas au dépôt officiel des candidatures.</p>
 </div>
</section>
</main>

<footer>
 <strong>${TITRE}</strong>
 <p>Faire mieux vivre • Aider aux changements</p>
 <p>© ${new Date().getFullYear()} — Tous droits réservés.</p>
</footer>

<script>
const formulaire = document.getElementById("formCandidature");
const message = document.getElementById("message");
const bouton = document.getElementById("boutonEnvoi");

document.querySelectorAll("[data-appel]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("callId").value = btn.dataset.appel;
    document.getElementById("candidature").scrollIntoView({behavior:"smooth"});
  });
});

function afficherMessage(type, contenu) {
  message.className = type;
  message.style.display = "block";
  message.innerHTML = contenu;
}

function lireFichier(fichier) {
 return new Promise((resolve, reject) => {
   const lecteur = new FileReader();
   lecteur.onload = () => {
     const resultat = String(lecteur.result);
     resolve({
       name: fichier.name,
       mimeType: fichier.type,
       size: fichier.size,
       base64: resultat.split(",")[1]
     });
   };
   lecteur.onerror = () => reject(new Error("Impossible de lire le fichier " + fichier.name));
   lecteur.readAsDataURL(fichier);
 });
}

formulaire.addEventListener("submit", async event => {
 event.preventDefault();
 message.style.display = "none";

    const fichiers = Array.from(document.getElementById("files").files);

    if (fichiers.length === 0) {
      afficherMessage("error", "Veuillez joindre au moins un document.");
      return;
    }

    if (fichiers.length > 5) {
      afficherMessage("error", "Vous pouvez joindre au maximum cinq documents.");
      return;
    }

    let total = 0;
    for (const f of fichiers) {
      total += f.size;
      if (f.size > 4 * 1024 * 1024) {
        afficherMessage("error", "Le fichier " + f.name + " dépasse 4 Mo.");
        return;
      }
    }

    if (total > 8 * 1024 * 1024) {
      afficherMessage("error", "La taille totale des fichiers dépasse 8 Mo.");
      return;
    }

    bouton.disabled = true;
    bouton.textContent = "Envoi et archivage des documents en cours...";

    try {
      const fichiersConvertis = await Promise.all(fichiers.map(lireFichier));

     const donnees = {
      callId: document.getElementById("callId").value,
      organization: document.getElementById("organization").value,
      representative: document.getElementById("representative").value,
      email: document.getElementById("email").value,
      telephone: document.getElementById("telephone").value,
      country: document.getElementById("country").value,
      city: document.getElementById("city").value,
      address: document.getElementById("address").value,
      projectTitle: document.getElementById("projectTitle").value,
    summary: document.getElementById("summary").value,
    amount: document.getElementById("amount").value,
    contribution: document.getElementById("contribution").value,
    confirmation: document.getElementById("confirmation").checked,
    files: fichiersConvertis
  };

  const reponse = await fetch("/api/candidature", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(donnees)
  });

  const resultat = await reponse.json();

  if (!reponse.ok || !resultat.success) {
    throw new Error(resultat.message || "Échec du dépôt de candidature.");
  }

  afficherMessage("success",
    "<h3>Candidature officiellement déposée !</h3>" +
    "<p>" + resultat.message + "</p>" +
    "<p>Votre numéro de référence :</p>" +
    "<div class='reference'>" + resultat.reference + "</div>" +
    "<p><strong>Important :</strong> conservez ce numéro pour tout suivi ultérieur de votre candidature.</p>" +
    "<button type='button' class='btn' id='copierReference'>Copier la référence</button>"
  );

  document.getElementById("copierReference").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(resultat.reference);
      document.getElementById("copierReference").textContent = "Référence copiée";
    } catch {
      document.getElementById("copierReference").textContent = resultat.reference;
    }
  });

  formulaire.reset();
  document.getElementById("country").value = "République démocratique du Congo";
  message.scrollIntoView({behavior:"smooth"});

 } catch (erreur) {
   afficherMessage("error", "Erreur : " + erreur.message);
 } finally {
   bouton.disabled = false;
   bouton.textContent = "Soumettre officiellement ma candidature";
 }
});
</script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
}

export default {
 async fetch(request, env) {
  const url = new URL(request.url);

      if (request.method === "GET" && url.pathname === "/") {
        return page();
      }

      if (request.method === "GET" && url.pathname === "/api/appels") {
        return json(APPELS);
      }

  if (request.method === "GET" && url.pathname === "/api/sante") {
    return json({
      success: true,
      plateforme: TITRE,
      baseDeDonnees: Boolean(env.Db),
      archivageGoogleDriveConfigure: Boolean(env.DRIVE_UPLOAD_URL && env.DRIVE_SECRET),
      appels: APPELS.length
    });
  }

      if (request.method === "POST" && url.pathname === "/api/candidature") {
        return traiterCandidature(request, env);
      }

      return json({ success: false, message: "Page ou service introuvable." }, 404);
  }
};
