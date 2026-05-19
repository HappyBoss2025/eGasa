// ═══════════════════════════════════════════════════════════════
//  e-GASA — DONNÉES SIMULÉES
//  Conformes aux Règles de Domaine (RD1–RD45) du mémoire
//  UATM GASA FORMATION — Année académique 2024-2025
// ═══════════════════════════════════════════════════════════════

// ─────────────────────────────────────────
//  COMPTES UTILISATEURS (pour la connexion)
//  Chaque compte a : email, motDePasse, role, idUtilisateur, idCentre
// ─────────────────────────────────────────
export const COMPTES = [
  // Super Admin (pas de centre)
  { idCompte: 1,  email: "superadmin@uatm-gasa.bj",       motDePasse: "superadmin123", role: "superadmin",         idUtilisateur: 1,  idCentre: null },
  // Administrateurs (RD5 : un admin → un seul centre)
  { idCompte: 2,  email: "admin.calavi@uatm-gasa.bj",      motDePasse: "admin123",      role: "administrateur",     idUtilisateur: 2,  idCentre: 1 },
  { idCompte: 3,  email: "admin.pnovo@uatm-gasa.bj",       motDePasse: "admin123",      role: "administrateur",     idUtilisateur: 3,  idCentre: 2 },
  { idCompte: 4,  email: "admin.gbega@uatm-gasa.bj",       motDePasse: "admin123",      role: "administrateur",     idUtilisateur: 4,  idCentre: 3 },
  { idCompte: 5,  email: "admin.agla@uatm-gasa.bj",        motDePasse: "admin123",      role: "administrateur",     idUtilisateur: 5,  idCentre: 4 },
  { idCompte: 6,  email: "admin.akpakpa@uatm-gasa.bj",     motDePasse: "admin123",      role: "administrateur",     idUtilisateur: 6,  idCentre: 5 },
  // Surveillants
  { idCompte: 7,  email: "surv.calavi@uatm-gasa.bj",       motDePasse: "surv123",       role: "surveillant",        idUtilisateur: 7,  idCentre: 1 },
  { idCompte: 8,  email: "surv.pnovo@uatm-gasa.bj",        motDePasse: "surv123",       role: "surveillant",        idUtilisateur: 8,  idCentre: 2 },
  // Secrétaires
  { idCompte: 9,  email: "secr.calavi@uatm-gasa.bj",       motDePasse: "secr123",       role: "secretaire",         idUtilisateur: 9,  idCentre: 1 },
  { idCompte: 10, email: "secr.pnovo@uatm-gasa.bj",        motDePasse: "secr123",       role: "secretaire",         idUtilisateur: 10, idCentre: 2 },
  // Enseignants
  { idCompte: 11, email: "a.koffi@uatm-gasa.bj",           motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 11, idCentre: 1 },
  { idCompte: 12, email: "r.adjovi@uatm-gasa.bj",          motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 12, idCentre: 1 },
  { idCompte: 13, email: "m.dossou@uatm-gasa.bj",          motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 13, idCentre: 1 },
  { idCompte: 14, email: "b.capo@uatm-gasa.bj",            motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 14, idCentre: 1 },
  { idCompte: 15, email: "f.agbodjan@uatm-gasa.bj",        motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 15, idCentre: 1 },
  { idCompte: 16, email: "t.hounkpe@uatm-gasa.bj",         motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 16, idCentre: 1 },
  { idCompte: 17, email: "p.zannou@uatm-gasa.bj",          motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 17, idCentre: 1 },
  { idCompte: 18, email: "a.gnonlonfoun@uatm-gasa.bj",     motDePasse: "ens123",        role: "enseignant",         idUtilisateur: 18, idCentre: 2 },
  // Service Examens
  { idCompte: 19, email: "examens.calavi@uatm-gasa.bj",    motDePasse: "exam123",       role: "serviceExamens",     idUtilisateur: 19, idCentre: 1 },
  { idCompte: 20, email: "examens.pnovo@uatm-gasa.bj",     motDePasse: "exam123",       role: "serviceExamens",     idUtilisateur: 20, idCentre: 2 },
  // Responsables de classe
  { idCompte: 21, email: "resp.l2info@uatm-gasa.bj",       motDePasse: "resp123",       role: "responsableClasse",  idUtilisateur: 21, idCentre: 1 },
  { idCompte: 22, email: "resp.l1gestion@uatm-gasa.bj",    motDePasse: "resp123",       role: "responsableClasse",  idUtilisateur: 22, idCentre: 1 },
];

// ─────────────────────────────────────────
//  UTILISATEURS (RD1, RD2)
// ─────────────────────────────────────────
export const UTILISATEURS = [
  { idUtilisateur: 1,  nom: "AHOUANSOU",     prenom: "Théophane",    sexe: "M", telephone: "+229 21 30 00 01", email: "superadmin@uatm-gasa.bj",       role: "superadmin",        statut: "Actif" },
  { idUtilisateur: 2,  nom: "KPÈDÈKPO",      prenom: "Barnabé",      sexe: "M", telephone: "+229 97 10 20 30", email: "admin.calavi@uatm-gasa.bj",      role: "administrateur",    statut: "Actif", idCentre: 1, poste: "Directeur pédagogique" },
  { idUtilisateur: 3,  nom: "DOSSOU",         prenom: "Fortunée",     sexe: "F", telephone: "+229 96 20 30 40", email: "admin.pnovo@uatm-gasa.bj",       role: "administrateur",    statut: "Actif", idCentre: 2, poste: "Directrice pédagogique" },
  { idUtilisateur: 4,  nom: "HOUNSOU",        prenom: "Marcel",       sexe: "M", telephone: "+229 95 30 40 50", email: "admin.gbega@uatm-gasa.bj",       role: "administrateur",    statut: "Actif", idCentre: 3, poste: "Directeur pédagogique" },
  { idUtilisateur: 5,  nom: "AGBODJAN",       prenom: "Clémentine",   sexe: "F", telephone: "+229 97 40 50 60", email: "admin.agla@uatm-gasa.bj",        role: "administrateur",    statut: "Actif", idCentre: 4, poste: "Directrice pédagogique" },
  { idUtilisateur: 6,  nom: "ZANNOU",         prenom: "Rodrigue",     sexe: "M", telephone: "+229 96 50 60 70", email: "admin.akpakpa@uatm-gasa.bj",     role: "administrateur",    statut: "Actif", idCentre: 5, poste: "Directeur pédagogique" },
  { idUtilisateur: 7,  nom: "VODOUNOU",       prenom: "Jean-Baptiste",sexe: "M", telephone: "+229 95 11 22 33", email: "surv.calavi@uatm-gasa.bj",       role: "surveillant",       statut: "Actif", idCentre: 1 },
  { idUtilisateur: 8,  nom: "DÈDÈWANOU",      prenom: "Henriette",    sexe: "F", telephone: "+229 97 22 33 44", email: "surv.pnovo@uatm-gasa.bj",        role: "surveillant",       statut: "Actif", idCentre: 2 },
  { idUtilisateur: 9,  nom: "SOSSOU",         prenom: "Joëlle",       sexe: "F", telephone: "+229 96 33 44 55", email: "secr.calavi@uatm-gasa.bj",       role: "secretaire",        statut: "Actif", idCentre: 1 },
  { idUtilisateur: 10, nom: "FASSINOU",       prenom: "Rachelle",     sexe: "F", telephone: "+229 95 44 55 66", email: "secr.pnovo@uatm-gasa.bj",        role: "secretaire",        statut: "Actif", idCentre: 2 },
  { idUtilisateur: 11, nom: "KOFFI",          prenom: "Anselme",      sexe: "M", telephone: "+229 97 23 45 67", email: "a.koffi@uatm-gasa.bj",           role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Maître de Conférences" },
  { idUtilisateur: 12, nom: "ADJOVÍ",         prenom: "Rosine",       sexe: "F", telephone: "+229 96 12 34 56", email: "r.adjovi@uatm-gasa.bj",          role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Docteur" },
  { idUtilisateur: 13, nom: "DOSSOU-YOVO",    prenom: "Marcel",       sexe: "M", telephone: "+229 95 87 65 43", email: "m.dossou@uatm-gasa.bj",          role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Professeur Titulaire" },
  { idUtilisateur: 14, nom: "CAPO-CHICHI",    prenom: "Barnabé",      sexe: "M", telephone: "+229 97 56 78 90", email: "b.capo@uatm-gasa.bj",            role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Docteur" },
  { idUtilisateur: 15, nom: "AGBODJAN",       prenom: "Félicité",     sexe: "F", telephone: "+229 96 78 90 12", email: "f.agbodjan@uatm-gasa.bj",        role: "enseignant",        statut: "Inactif",idCentre: 1, grade: "Assistante" },
  { idUtilisateur: 16, nom: "HOUNKPÈ",        prenom: "Théodore",     sexe: "M", telephone: "+229 97 45 67 89", email: "t.hounkpe@uatm-gasa.bj",         role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Chargé de Cours" },
  { idUtilisateur: 17, nom: "ZANNOU",         prenom: "Parfait",      sexe: "M", telephone: "+229 96 90 12 34", email: "p.zannou@uatm-gasa.bj",          role: "enseignant",        statut: "Actif", idCentre: 1, grade: "Chargé de Cours" },
  { idUtilisateur: 18, nom: "GNONLONFOUN",    prenom: "Akossiwa",     sexe: "F", telephone: "+229 95 34 56 78", email: "a.gnonlonfoun@uatm-gasa.bj",     role: "enseignant",        statut: "Actif", idCentre: 2, grade: "Maître de Conférences" },
  { idUtilisateur: 19, nom: "AHOUANDJINOU",   prenom: "Romuald",      sexe: "M", telephone: "+229 97 55 66 77", email: "examens.calavi@uatm-gasa.bj",    role: "serviceExamens",    statut: "Actif", idCentre: 1 },
  { idUtilisateur: 20, nom: "BOSSOU",         prenom: "Clarisse",     sexe: "F", telephone: "+229 96 66 77 88", email: "examens.pnovo@uatm-gasa.bj",     role: "serviceExamens",    statut: "Actif", idCentre: 2 },
  { idUtilisateur: 21, nom: "MENSAH",         prenom: "Adélaïde",     sexe: "F", telephone: "+229 95 77 88 99", email: "resp.l2info@uatm-gasa.bj",       role: "responsableClasse", statut: "Actif", idCentre: 1 },
  { idUtilisateur: 22, nom: "NOUDÉHOU",       prenom: "Jocelyn",      sexe: "M", telephone: "+229 97 88 99 00", email: "resp.l1gestion@uatm-gasa.bj",    role: "responsableClasse", statut: "Actif", idCentre: 1 },
];

// ─────────────────────────────────────────
//  CENTRES (RD4, RD5)
// ─────────────────────────────────────────
export const CENTRES = [
  { idCentre: 1, nomCentre: "UATM GASA — Calavi",    ville: "Calavi",     telephone: "+229 21 30 11 11", statut: "Actif",   dateCreation: "2010-09-01", description: "Centre principal, siège social" },
  { idCentre: 2, nomCentre: "UATM GASA — Porto-Novo",ville: "Porto-Novo", telephone: "+229 20 22 22 22", statut: "Actif",   dateCreation: "2012-10-01", description: "Centre de Porto-Novo" },
  { idCentre: 3, nomCentre: "UATM GASA — Gbégamey",  ville: "Gbégamey",   telephone: "+229 21 33 33 33", statut: "Actif",   dateCreation: "2014-09-01", description: "Centre de Gbégamey" },
  { idCentre: 4, nomCentre: "UATM GASA — Agla",       ville: "Agla",       telephone: "+229 21 44 44 44", statut: "Actif",   dateCreation: "2015-10-01", description: "Centre d'Agla" },
  { idCentre: 5, nomCentre: "UATM GASA — Akpakpa",   ville: "Akpakpa",    telephone: "+229 21 55 55 55", statut: "Actif",   dateCreation: "2016-09-01", description: "Centre d'Akpakpa" },
];

// ─────────────────────────────────────────
//  ANNÉES D'ÉTUDE (RD7, RD8)
// ─────────────────────────────────────────
export const ANNEES_ETUDE = [
  { idAnneeEtude: 1, libAnneeEtude: "Licence 1", abrev: "L1" },
  { idAnneeEtude: 2, libAnneeEtude: "Licence 2", abrev: "L2" },
  { idAnneeEtude: 3, libAnneeEtude: "Licence 3", abrev: "L3" },
  { idAnneeEtude: 4, libAnneeEtude: "Master 1",  abrev: "M1" },
  { idAnneeEtude: 5, libAnneeEtude: "Master 2",  abrev: "M2" },
];

// ─────────────────────────────────────────
//  SEMESTRES (RD8)
// ─────────────────────────────────────────
export const SEMESTRES = [
  { idSemestre: 1, libSemestre: "Semestre 1", idAnneeEtude: 1, anneeAcademique: "2024-2025", dateDebut: "2024-10-01", dateFin: "2025-02-28" },
  { idSemestre: 2, libSemestre: "Semestre 2", idAnneeEtude: 1, anneeAcademique: "2024-2025", dateDebut: "2025-03-10", dateFin: "2025-07-31" },
  { idSemestre: 3, libSemestre: "Semestre 3", idAnneeEtude: 2, anneeAcademique: "2024-2025", dateDebut: "2024-10-01", dateFin: "2025-02-28" },
  { idSemestre: 4, libSemestre: "Semestre 4", idAnneeEtude: 2, anneeAcademique: "2024-2025", dateDebut: "2025-03-10", dateFin: "2025-07-31" },
  { idSemestre: 5, libSemestre: "Semestre 5", idAnneeEtude: 3, anneeAcademique: "2024-2025", dateDebut: "2024-10-01", dateFin: "2025-02-28" },
  { idSemestre: 6, libSemestre: "Semestre 6", idAnneeEtude: 3, anneeAcademique: "2024-2025", dateDebut: "2025-03-10", dateFin: "2025-07-31" },
];

// ─────────────────────────────────────────
//  FILIÈRES & OPTIONS (RD9, RD10)
// ─────────────────────────────────────────
export const FILIERES = [
  { idFiliere: 1, nomFiliere: "Informatique de Gestion",  code: "IG"  },
  { idFiliere: 2, nomFiliere: "Gestion des Entreprises",  code: "GE"  },
  { idFiliere: 3, nomFiliere: "Comptabilité & Finance",   code: "CF"  },
  { idFiliere: 4, nomFiliere: "Marketing & Commerce",     code: "MC"  },
  { idFiliere: 5, nomFiliere: "Secrétariat de Direction", code: "SD"  },
  { idFiliere: 6, nomFiliere: "Logistique & Transport",   code: "LT"  },
];

// RD9 : une option appartient à une seule filière
export const OPTIONS = [
  { idOption: 1, libOption: "Systèmes d'Information et Logiciels",    code: "SIL", idFiliere: 1 },
  { idOption: 2, libOption: "Gestion des Technologies et Réseaux",    code: "GTR", idFiliere: 1 },
  { idOption: 3, libOption: "Gestion Financière et Comptable",        code: "GFC", idFiliere: 2 },
  { idOption: 4, libOption: "Management et Ressources Humaines",      code: "MRH", idFiliere: 2 },
  { idOption: 5, libOption: "Comptabilité Générale",                   code: "CG",  idFiliere: 3 },
  { idOption: 6, libOption: "Finance d'Entreprise",                    code: "FE",  idFiliere: 3 },
  { idOption: 7, libOption: "Marketing Stratégique",                   code: "MKG", idFiliere: 4 },
  { idOption: 8, libOption: "Commerce International",                  code: "CI",  idFiliere: 4 },
  { idOption: 9, libOption: "Secrétariat Bureautique",                code: "SB",  idFiliere: 5 },
  { idOption: 10,libOption: "Transport & Logistique Internationale",  code: "TLI", idFiliere: 6 },
];

// ─────────────────────────────────────────
//  UNITÉS D'ENSEIGNEMENT & MATIÈRES (RD21, RD22)
// ─────────────────────────────────────────
export const UNITES_ENSEIGNEMENT = [
  { idUE: 1, libUE: "Informatique Fondamentale",     idFiliere: 1, idSemestre: 1 },
  { idUE: 2, libUE: "Développement Web",             idFiliere: 1, idSemestre: 1 },
  { idUE: 3, libUE: "Réseaux & Systèmes",            idFiliere: 1, idSemestre: 3 },
  { idUE: 4, libUE: "Gestion d'Entreprise",          idFiliere: 2, idSemestre: 1 },
  { idUE: 5, libUE: "Comptabilité de Base",           idFiliere: 3, idSemestre: 1 },
  { idUE: 6, libUE: "Finance Appliquée",             idFiliere: 3, idSemestre: 3 },
  { idUE: 7, libUE: "Marketing Opérationnel",        idFiliere: 4, idSemestre: 1 },
  { idUE: 8, libUE: "Droit & Réglementation",        idFiliere: 2, idSemestre: 3 },
];

// RD20 : un enseignant peut enseigner plusieurs matières
// RD21 : une matière peut appartenir à plusieurs UE
// RD22 : une matière peut être dispensée dans plusieurs options
export const MATIERES = [
  { idMatiere: 1,  nomMatiere: "Algorithmique & Structures de données", coefficient: 3, nbrHeure: 45, idUE: 1, idOption: 1, idEnseignant: 11 },
  { idMatiere: 2,  nomMatiere: "Programmation orientée objet",           coefficient: 3, nbrHeure: 40, idUE: 1, idOption: 1, idEnseignant: 11 },
  { idMatiere: 3,  nomMatiere: "Programmation Web (HTML/CSS/JS)",        coefficient: 2, nbrHeure: 35, idUE: 2, idOption: 1, idEnseignant: 12 },
  { idMatiere: 4,  nomMatiere: "Frameworks Web (React/Vue)",             coefficient: 2, nbrHeure: 30, idUE: 2, idOption: 1, idEnseignant: 12 },
  { idMatiere: 5,  nomMatiere: "Base de données (MySQL)",                coefficient: 3, nbrHeure: 40, idUE: 1, idOption: 2, idEnseignant: 14 },
  { idMatiere: 6,  nomMatiere: "Réseaux & Télécommunications",           coefficient: 3, nbrHeure: 45, idUE: 3, idOption: 2, idEnseignant: 17 },
  { idMatiere: 7,  nomMatiere: "Sécurité informatique",                  coefficient: 2, nbrHeure: 30, idUE: 3, idOption: 2, idEnseignant: 14 },
  { idMatiere: 8,  nomMatiere: "Gestion Financière",                     coefficient: 3, nbrHeure: 45, idUE: 4, idOption: 3, idEnseignant: 13 },
  { idMatiere: 9,  nomMatiere: "Management des organisations",           coefficient: 2, nbrHeure: 30, idUE: 4, idOption: 4, idEnseignant: 16 },
  { idMatiere: 10, nomMatiere: "Comptabilité générale",                  coefficient: 3, nbrHeure: 45, idUE: 5, idOption: 5, idEnseignant: 15 },
  { idMatiere: 11, nomMatiere: "Fiscalité & Droit fiscal",               coefficient: 2, nbrHeure: 30, idUE: 5, idOption: 5, idEnseignant: 13 },
  { idMatiere: 12, nomMatiere: "Finance d'entreprise",                   coefficient: 3, nbrHeure: 40, idUE: 6, idOption: 6, idEnseignant: 13 },
  { idMatiere: 13, nomMatiere: "Marketing stratégique",                  coefficient: 3, nbrHeure: 40, idUE: 7, idOption: 7, idEnseignant: 16 },
  { idMatiere: 14, nomMatiere: "Droit des affaires",                     coefficient: 2, nbrHeure: 30, idUE: 8, idOption: 3, idEnseignant: 18 },
];

// ─────────────────────────────────────────
//  SALLES (RD25)
// ─────────────────────────────────────────
export const SALLES = [
  { idSalle: 1, nomSalle: "Salle A1",       capacite: 50,  type: "Cours magistral",   idCentre: 1, equipements: ["Projecteur","Tableau blanc","Climatisation"] },
  { idSalle: 2, nomSalle: "Salle A2",       capacite: 50,  type: "Cours magistral",   idCentre: 1, equipements: ["Projecteur","Tableau blanc","Climatisation"] },
  { idSalle: 3, nomSalle: "Salle B1",       capacite: 35,  type: "Travaux dirigés",   idCentre: 1, equipements: ["Tableau blanc","Ventilateurs"] },
  { idSalle: 4, nomSalle: "Salle B2",       capacite: 35,  type: "Travaux dirigés",   idCentre: 1, equipements: ["Tableau blanc"] },
  { idSalle: 5, nomSalle: "Laboratoire 1",  capacite: 30,  type: "Travaux pratiques", idCentre: 1, equipements: ["30 PC","Projecteur","Internet fibre"] },
  { idSalle: 6, nomSalle: "Laboratoire 2",  capacite: 30,  type: "Travaux pratiques", idCentre: 1, equipements: ["30 PC","Projecteur"] },
  { idSalle: 7, nomSalle: "Amphithéâtre",   capacite: 200, type: "Amphi",             idCentre: 1, equipements: ["Système son","2 Projecteurs","Micros"] },
  { idSalle: 8, nomSalle: "Salle Examen",   capacite: 80,  type: "Examen",            idCentre: 1, equipements: ["Tables individuelles"] },
  { idSalle: 9, nomSalle: "Salle C1",       capacite: 45,  type: "Cours magistral",   idCentre: 2, equipements: ["Projecteur","Tableau"] },
  { idSalle: 10,nomSalle: "Salle C2",       capacite: 35,  type: "Travaux dirigés",   idCentre: 2, equipements: ["Tableau blanc"] },
];

// ─────────────────────────────────────────
//  CRÉNEAUX HORAIRES
// ─────────────────────────────────────────
export const CRENEAUX = [
  { idCreneau: 1, libelle: "07h30 – 09h30" },
  { idCreneau: 2, libelle: "09h30 – 11h30" },
  { idCreneau: 3, libelle: "11h30 – 13h30" },
  { idCreneau: 4, libelle: "13h30 – 15h30" },
  { idCreneau: 5, libelle: "15h30 – 17h30" },
  { idCreneau: 6, libelle: "17h30 – 19h30" },
];

export const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

// ─────────────────────────────────────────
//  EMPLOIS DU TEMPS & SÉANCES (RD23–RD29)
// ─────────────────────────────────────────
// RD27 : un emploi du temps peut contenir plusieurs séances
// RD28 : un emploi du temps concerne une seule filière
export const EMPLOIS_DU_TEMPS = [
  { idEmploi: 1, idFiliere: 1, idAnneeEtude: 2, idSemestre: 3, idCentre: 1, anneeAcademique: "2024-2025", dateDebut: "2025-04-06", dateFin: "2025-06-14", statut: "Validé" },
  { idEmploi: 2, idFiliere: 1, idAnneeEtude: 1, idSemestre: 1, idCentre: 1, anneeAcademique: "2024-2025", dateDebut: "2024-10-01", dateFin: "2025-02-28", statut: "Validé" },
  { idEmploi: 3, idFiliere: 2, idAnneeEtude: 2, idSemestre: 3, idCentre: 1, anneeAcademique: "2024-2025", dateDebut: "2025-04-06", dateFin: "2025-06-14", statut: "En attente" },
];

// RD23 : une séance est programmée par un seul surveillant
// RD24 : une séance concerne une seule matière
// RD25 : une séance se déroule dans une seule salle
// RD26 : une séance se déroule pendant une seule période
export const SEANCES = [
  { idSeance: 1,  idEmploi: 1, jour: "Lundi",    idCreneau: 1, idMatiere: 1,  idSalle: 1, idEnseignant: 11, typeSeance: "CM", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 2,  idEmploi: 1, jour: "Lundi",    idCreneau: 2, idMatiere: 3,  idSalle: 3, idEnseignant: 12, typeSeance: "TD", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 3,  idEmploi: 1, jour: "Lundi",    idCreneau: 4, idMatiere: 5,  idSalle: 5, idEnseignant: 14, typeSeance: "TP", idOption: 2, idSurveillant: 7, valide: false },
  { idSeance: 4,  idEmploi: 1, jour: "Mardi",    idCreneau: 1, idMatiere: 2,  idSalle: 1, idEnseignant: 11, typeSeance: "CM", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 5,  idEmploi: 1, jour: "Mardi",    idCreneau: 2, idMatiere: 4,  idSalle: 3, idEnseignant: 12, typeSeance: "TD", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 6,  idEmploi: 1, jour: "Mercredi", idCreneau: 2, idMatiere: 6,  idSalle: 2, idEnseignant: 17, typeSeance: "CM", idOption: 2, idSurveillant: 7, valide: true  },
  { idSeance: 7,  idEmploi: 1, jour: "Mercredi", idCreneau: 4, idMatiere: 7,  idSalle: 6, idEnseignant: 14, typeSeance: "TP", idOption: 2, idSurveillant: 7, valide: true  },
  { idSeance: 8,  idEmploi: 1, jour: "Jeudi",    idCreneau: 1, idMatiere: 1,  idSalle: 3, idEnseignant: 11, typeSeance: "TD", idOption: 1, idSurveillant: 7, valide: false },
  { idSeance: 9,  idEmploi: 1, jour: "Jeudi",    idCreneau: 3, idMatiere: 5,  idSalle: 5, idEnseignant: 14, typeSeance: "TP", idOption: 2, idSurveillant: 7, valide: true  },
  { idSeance: 10, idEmploi: 1, jour: "Vendredi", idCreneau: 2, idMatiere: 3,  idSalle: 2, idEnseignant: 12, typeSeance: "CM", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 11, idEmploi: 1, jour: "Samedi",   idCreneau: 1, idMatiere: 2,  idSalle: 3, idEnseignant: 11, typeSeance: "TD", idOption: 1, idSurveillant: 7, valide: true  },
  { idSeance: 12, idEmploi: 2, jour: "Lundi",    idCreneau: 2, idMatiere: 1,  idSalle: 7, idEnseignant: 11, typeSeance: "CM", idOption: 1, idSurveillant: 7, valide: true  },
];

// ─────────────────────────────────────────
//  ÉTUDIANTS & INSCRIPTIONS (RD7, RD10, RD12–RD15)
// ─────────────────────────────────────────
export const ETUDIANTS = [
  { idEtudiant: 1,  nom: "DOSSOU-YOVO",   prenom: "Armelle",     sexe: "F", telephone: "+229 97 11 22 33", email: "armelle.dossou@student.uatm-gasa.bj"   },
  { idEtudiant: 2,  nom: "HOUNKPÈ",       prenom: "Rodrigue",    sexe: "M", telephone: "+229 96 22 33 44", email: "rodrigue.hounkpe@student.uatm-gasa.bj" },
  { idEtudiant: 3,  nom: "AGBODJAN",      prenom: "Clarisse",    sexe: "F", telephone: "+229 95 33 44 55", email: "clarisse.agbodjan@student.uatm-gasa.bj"},
  { idEtudiant: 4,  nom: "CAPO-CHICHI",   prenom: "Wilfried",    sexe: "M", telephone: "+229 97 44 55 66", email: "wilfried.capo@student.uatm-gasa.bj"    },
  { idEtudiant: 5,  nom: "ZANNOU",        prenom: "Fabiola",     sexe: "F", telephone: "+229 96 55 66 77", email: "fabiola.zannou@student.uatm-gasa.bj"   },
  { idEtudiant: 6,  nom: "ADJOVI",        prenom: "Prince",      sexe: "M", telephone: "+229 95 66 77 88", email: "prince.adjovi@student.uatm-gasa.bj"    },
  { idEtudiant: 7,  nom: "GBAGUIDI",      prenom: "Séraphine",   sexe: "F", telephone: "+229 97 77 88 99", email: "seraphine.gbaguidi@student.uatm-gasa.bj"},
  { idEtudiant: 8,  nom: "VODOUNOU",      prenom: "Rachelle",    sexe: "F", telephone: "+229 96 88 99 00", email: "rachelle.vodounou@student.uatm-gasa.bj" },
  { idEtudiant: 9,  nom: "SOSSOU",        prenom: "Bénédicte",   sexe: "F", telephone: "+229 95 99 00 11", email: "benedicte.sossou@student.uatm-gasa.bj"  },
  { idEtudiant: 10, nom: "HOUNSOU",       prenom: "Éric",        sexe: "M", telephone: "+229 97 00 11 22", email: "eric.hounsou@student.uatm-gasa.bj"      },
  { idEtudiant: 11, nom: "AHOUANDJINOU",  prenom: "Rosalie",     sexe: "F", telephone: "+229 96 11 22 33", email: "rosalie.ahouandjinou@student.uatm-gasa.bj"},
  { idEtudiant: 12, nom: "LÈGBA",         prenom: "Fortuné",     sexe: "M", telephone: "+229 95 22 33 44", email: "fortune.legba@student.uatm-gasa.bj"     },
  { idEtudiant: 13, nom: "KPÈDÈKPO",      prenom: "Ariane",      sexe: "F", telephone: "+229 97 33 44 55", email: "ariane.kpedekpo@student.uatm-gasa.bj"  },
  { idEtudiant: 14, nom: "MENSAH",        prenom: "Adélaïde",    sexe: "F", telephone: "+229 96 44 55 66", email: "adelaide.mensah@student.uatm-gasa.bj"  },
  { idEtudiant: 15, nom: "FASSINOU",      prenom: "Wilfrid",     sexe: "M", telephone: "+229 95 55 66 77", email: "wilfrid.fassinou@student.uatm-gasa.bj"  },
];

// RD12 : une inscription → un étudiant + une année + une option + un centre
// RD11 : inscrit par une secrétaire
export const INSCRIPTIONS = [
  { idInscription: 1,  matricule: "UATM-CAL-2024-001", idEtudiant: 1,  idOption: 1, idAnneeEtude: 2, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-02", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 2,  matricule: "UATM-CAL-2024-002", idEtudiant: 2,  idOption: 1, idAnneeEtude: 2, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-03", statutDossier: "Incomplet",  frais: "Partiel" },
  { idInscription: 3,  matricule: "UATM-CAL-2024-003", idEtudiant: 3,  idOption: 5, idAnneeEtude: 1, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-03", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 4,  matricule: "UATM-CAL-2024-004", idEtudiant: 4,  idOption: 3, idAnneeEtude: 3, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-04", statutDossier: "Complet",    frais: "Impayé"  },
  { idInscription: 5,  matricule: "UATM-CAL-2024-005", idEtudiant: 5,  idOption: 7, idAnneeEtude: 1, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-05", statutDossier: "En attente", frais: "Impayé"  },
  { idInscription: 6,  matricule: "UATM-CAL-2024-006", idEtudiant: 6,  idOption: 1, idAnneeEtude: 3, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-06", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 7,  matricule: "UATM-CAL-2024-007", idEtudiant: 7,  idOption: 1, idAnneeEtude: 3, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-07", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 8,  matricule: "UATM-CAL-2024-008", idEtudiant: 8,  idOption: 10,idAnneeEtude: 1, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-08", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 9,  matricule: "UATM-CAL-2024-009", idEtudiant: 9,  idOption: 3, idAnneeEtude: 2, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-09", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 10, matricule: "UATM-CAL-2024-010", idEtudiant: 10, idOption: 1, idAnneeEtude: 1, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-10", statutDossier: "Incomplet",  frais: "Partiel" },
  { idInscription: 11, matricule: "UATM-CAL-2024-011", idEtudiant: 11, idOption: 1, idAnneeEtude: 1, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-11", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 12, matricule: "UATM-CAL-2024-012", idEtudiant: 12, idOption: 3, idAnneeEtude: 2, idCentre: 1, anneeAcademique: "2024-2025", idSecretaire: 9, dateInscription: "2024-10-12", statutDossier: "Incomplet",  frais: "Partiel" },
  { idInscription: 13, matricule: "UATM-PNO-2024-001", idEtudiant: 13, idOption: 9, idAnneeEtude: 1, idCentre: 2, anneeAcademique: "2024-2025", idSecretaire:10, dateInscription: "2024-10-07", statutDossier: "Complet",    frais: "Payé"    },
  { idInscription: 14, matricule: "UATM-PNO-2024-002", idEtudiant: 14, idOption: 5, idAnneeEtude: 2, idCentre: 2, anneeAcademique: "2024-2025", idSecretaire:10, dateInscription: "2024-10-09", statutDossier: "En attente", frais: "Impayé"  },
  { idInscription: 15, matricule: "UATM-PNO-2024-003", idEtudiant: 15, idOption: 5, idAnneeEtude: 1, idCentre: 2, anneeAcademique: "2024-2025", idSecretaire:10, dateInscription: "2024-10-05", statutDossier: "Complet",    frais: "Payé"    },
];

// ─────────────────────────────────────────
//  TUTEURS (RD41)
//  Un tuteur peut être associé à plusieurs étudiants
// ─────────────────────────────────────────
export const TUTEURS = [
  { idTuteur: 1, nom: "DOSSOU-YOVO",  prenom: "Norbert",     sexe: "M", telephone: "+229 97 11 00 11", email: "n.dossou@gmail.com",   lienParente: "Père"  },
  { idTuteur: 2, nom: "HOUNKPÈ",      prenom: "Clémentine",  sexe: "F", telephone: "+229 96 22 00 22", email: "c.hounkpe@gmail.com",  lienParente: "Mère"  },
  { idTuteur: 3, nom: "AGBODJAN",     prenom: "Théodore",    sexe: "M", telephone: "+229 95 33 00 33", email: "t.agbodjan@gmail.com", lienParente: "Père"  },
  { idTuteur: 4, nom: "CAPO-CHICHI",  prenom: "Rosalie",     sexe: "F", telephone: "+229 97 44 00 44", email: "r.capo@gmail.com",     lienParente: "Mère"  },
  { idTuteur: 5, nom: "ZANNOU",       prenom: "Parfait",     sexe: "M", telephone: "+229 96 55 00 55", email: "p.zannou@gmail.com",   lienParente: "Père"  },
  { idTuteur: 6, nom: "HOUNSOU",      prenom: "Valentin",    sexe: "M", telephone: "+229 95 66 00 66", email: "v.hounsou@gmail.com",  lienParente: "Père"  },
  { idTuteur: 7, nom: "AHOUANDJINOU", prenom: "Rémi",        sexe: "M", telephone: "+229 97 77 00 77", email: "r.ahouandjinou@gmail.com", lienParente: "Père" },
];

// Association tuteur → étudiants (RD41 : un tuteur peut avoir plusieurs étudiants)
export const TUTEUR_ETUDIANT = [
  { idTuteur: 1, idEtudiant: 1 },
  { idTuteur: 2, idEtudiant: 2 },
  { idTuteur: 3, idEtudiant: 3 },
  { idTuteur: 4, idEtudiant: 4 },
  { idTuteur: 5, idEtudiant: 5 },
  { idTuteur: 5, idEtudiant: 8  }, // Parfait Zannou tuteur de Fabiola ET Rachelle
  { idTuteur: 6, idEtudiant: 10 },
  { idTuteur: 7, idEtudiant: 11 },
];

// ─────────────────────────────────────────
//  LISTES DE PRÉSENCE (RD36–RD40)
// ─────────────────────────────────────────
// RD36 : créée par un responsable de classe ou enseignant
// RD37 : concerne une seule séance
export const LISTES_PRESENCE = [
  { idListe: 1, idSeance: 1, idResponsable: 11, dateSeance: "2025-05-12", statut: "Validée" },
  { idListe: 2, idSeance: 2, idResponsable: 12, dateSeance: "2025-05-12", statut: "Validée" },
  { idListe: 3, idSeance: 4, idResponsable: 11, dateSeance: "2025-05-13", statut: "Validée" },
  { idListe: 4, idSeance: 6, idResponsable: 17, dateSeance: "2025-05-14", statut: "En cours" },
  { idListe: 5, idSeance: 1, idResponsable: 11, dateSeance: "2025-05-19", statut: "En attente" },
];

// Présences par étudiant dans chaque liste
export const PRESENCES = [
  // Liste 1 — Séance 1 — Algorithmique L2 SIL
  { idPresence: 1,  idListe: 1, idEtudiant: 1,  statut: "Présent",  justificatif: null },
  { idPresence: 2,  idListe: 1, idEtudiant: 2,  statut: "Absent",   justificatif: null },
  { idPresence: 3,  idListe: 1, idEtudiant: 6,  statut: "Présent",  justificatif: null },
  { idPresence: 4,  idListe: 1, idEtudiant: 7,  statut: "Retard",   justificatif: null },
  { idPresence: 5,  idListe: 1, idEtudiant: 10, statut: "Présent",  justificatif: null },
  { idPresence: 6,  idListe: 1, idEtudiant: 11, statut: "Présent",  justificatif: null },
  // Liste 2 — Programmation Web L2 SIL
  { idPresence: 7,  idListe: 2, idEtudiant: 1,  statut: "Présent",  justificatif: null },
  { idPresence: 8,  idListe: 2, idEtudiant: 2,  statut: "Présent",  justificatif: null },
  { idPresence: 9,  idListe: 2, idEtudiant: 6,  statut: "Absent",   justificatif: "Maladie" },
  { idPresence: 10, idListe: 2, idEtudiant: 7,  statut: "Présent",  justificatif: null },
  { idPresence: 11, idListe: 2, idEtudiant: 10, statut: "Retard",   justificatif: null },
  { idPresence: 12, idListe: 2, idEtudiant: 11, statut: "Présent",  justificatif: null },
  // Liste 3 — POO L2 SIL
  { idPresence: 13, idListe: 3, idEtudiant: 1,  statut: "Présent",  justificatif: null },
  { idPresence: 14, idListe: 3, idEtudiant: 2,  statut: "Absent",   justificatif: null },
  { idPresence: 15, idListe: 3, idEtudiant: 6,  statut: "Présent",  justificatif: null },
  { idPresence: 16, idListe: 3, idEtudiant: 7,  statut: "Présent",  justificatif: null },
  { idPresence: 17, idListe: 3, idEtudiant: 10, statut: "Absent",   justificatif: null },
  { idPresence: 18, idListe: 3, idEtudiant: 11, statut: "Présent",  justificatif: null },
];

// ─────────────────────────────────────────
//  ÉVALUATIONS & NOTES (RD30–RD33)
// ─────────────────────────────────────────
export const EVALUATIONS = [
  { idEval: 1, typeEval: "Interrogation", idMatiere: 1, idSemestre: 3, idOption: 1, dateEval: "2025-03-15", barème: 20, planifiePar: 19 },
  { idEval: 2, typeEval: "Devoir",        idMatiere: 1, idSemestre: 3, idOption: 1, dateEval: "2025-04-20", barème: 20, planifiePar: 19 },
  { idEval: 3, typeEval: "Examen S3",     idMatiere: 1, idSemestre: 3, idOption: 1, dateEval: "2025-06-10", barème: 20, planifiePar: 19 },
  { idEval: 4, typeEval: "Interrogation", idMatiere: 3, idSemestre: 3, idOption: 1, dateEval: "2025-03-18", barème: 20, planifiePar: 19 },
  { idEval: 5, typeEval: "Examen S3",     idMatiere: 3, idSemestre: 3, idOption: 1, dateEval: "2025-06-12", barème: 20, planifiePar: 19 },
  { idEval: 6, typeEval: "Interrogation", idMatiere: 5, idSemestre: 3, idOption: 2, dateEval: "2025-03-20", barème: 20, planifiePar: 19 },
  { idEval: 7, typeEval: "Examen S3",     idMatiere: 5, idSemestre: 3, idOption: 2, dateEval: "2025-06-14", barème: 20, planifiePar: 19 },
];

// RD32 : une note appartient à une seule évaluation
// RD33 : un étudiant peut obtenir plusieurs notes
export const NOTES = [
  // Éval 1 — Algorithmique — Interrogation
  { idNote: 1,  idEval: 1, idEtudiant: 1,  note: 14.5, saisiePar: 11, valide: true  },
  { idNote: 2,  idEval: 1, idEtudiant: 2,  note: 11.0, saisiePar: 11, valide: true  },
  { idNote: 3,  idEval: 1, idEtudiant: 6,  note: 16.0, saisiePar: 11, valide: true  },
  { idNote: 4,  idEval: 1, idEtudiant: 7,  note: 13.5, saisiePar: 11, valide: true  },
  { idNote: 5,  idEval: 1, idEtudiant: 10, note: 9.0,  saisiePar: 11, valide: true  },
  { idNote: 6,  idEval: 1, idEtudiant: 11, note: 15.0, saisiePar: 11, valide: true  },
  // Éval 2 — Algorithmique — Devoir
  { idNote: 7,  idEval: 2, idEtudiant: 1,  note: 13.0, saisiePar: 11, valide: true  },
  { idNote: 8,  idEval: 2, idEtudiant: 2,  note: 10.5, saisiePar: 11, valide: true  },
  { idNote: 9,  idEval: 2, idEtudiant: 6,  note: 17.0, saisiePar: 11, valide: true  },
  { idNote: 10, idEval: 2, idEtudiant: 7,  note: 12.0, saisiePar: 11, valide: true  },
  { idNote: 11, idEval: 2, idEtudiant: 10, note: 8.5,  saisiePar: 11, valide: false },
  { idNote: 12, idEval: 2, idEtudiant: 11, note: 14.5, saisiePar: 11, valide: true  },
  // Éval 3 — Algorithmique — Examen
  { idNote: 13, idEval: 3, idEtudiant: 1,  note: 15.0, saisiePar: 19, valide: true  },
  { idNote: 14, idEval: 3, idEtudiant: 2,  note: 12.0, saisiePar: 19, valide: true  },
  { idNote: 15, idEval: 3, idEtudiant: 6,  note: 18.0, saisiePar: 19, valide: true  },
  { idNote: 16, idEval: 3, idEtudiant: 7,  note: 11.5, saisiePar: 19, valide: true  },
  { idNote: 17, idEval: 3, idEtudiant: 10, note: 7.0,  saisiePar: 19, valide: false },
  { idNote: 18, idEval: 3, idEtudiant: 11, note: 16.0, saisiePar: 19, valide: true  },
  // Éval 4 — Prog Web — Interrogation
  { idNote: 19, idEval: 4, idEtudiant: 1,  note: 16.0, saisiePar: 12, valide: true  },
  { idNote: 20, idEval: 4, idEtudiant: 2,  note: 13.0, saisiePar: 12, valide: true  },
  { idNote: 21, idEval: 4, idEtudiant: 6,  note: 14.0, saisiePar: 12, valide: true  },
  { idNote: 22, idEval: 4, idEtudiant: 7,  note: 12.5, saisiePar: 12, valide: true  },
  { idNote: 23, idEval: 4, idEtudiant: 10, note: 10.0, saisiePar: 12, valide: true  },
  { idNote: 24, idEval: 4, idEtudiant: 11, note: 17.5, saisiePar: 12, valide: true  },
];

// ─────────────────────────────────────────
//  BULLETINS (RD34, RD35)
// ─────────────────────────────────────────
// RD35 : un bulletin → une année + un semestre + une filière + une option
export const BULLETINS = [
  { idBulletin: 1, idEtudiant: 1,  idAnneeEtude: 2, idSemestre: 3, idFiliere: 1, idOption: 1, idCentre: 1, anneeAcademique: "2024-2025", moyenne: 14.5, rang: 2, mention: "Bien",         statut: "Généré" },
  { idBulletin: 2, idEtudiant: 6,  idAnneeEtude: 3, idSemestre: 5, idFiliere: 1, idOption: 1, idCentre: 1, anneeAcademique: "2024-2025", moyenne: 16.1, rang: 1, mention: "Très bien",    statut: "Généré" },
  { idBulletin: 3, idEtudiant: 7,  idAnneeEtude: 3, idSemestre: 5, idFiliere: 1, idOption: 1, idCentre: 1, anneeAcademique: "2024-2025", moyenne: 12.3, rang: 3, mention: "Assez bien",   statut: "Généré" },
  { idBulletin: 4, idEtudiant: 2,  idAnneeEtude: 2, idSemestre: 3, idFiliere: 1, idOption: 1, idCentre: 1, anneeAcademique: "2024-2025", moyenne: 11.1, rang: 4, mention: "Passable",     statut: "En attente" },
  { idBulletin: 5, idEtudiant: 10, idAnneeEtude: 1, idSemestre: 1, idFiliere: 1, idOption: 1, idCentre: 1, anneeAcademique: "2024-2025", moyenne: 8.5,  rang: 6, mention: "Insuffisant",  statut: "En attente" },
];

// ─────────────────────────────────────────
//  MESSAGES & NOTIFICATIONS (RD42–RD45)
// ─────────────────────────────────────────
// RD43 : tuteur → plusieurs conversations
// RD44 : conversation → plusieurs messages
export const CONVERSATIONS = [
  { idConv: 1, idTuteur: 1, idInterlocuteur: 11, role: "enseignant",      sujet: "Suivi de Armelle en Algorithmique",      dateCreation: "2025-05-10" },
  { idConv: 2, idTuteur: 2, idInterlocuteur: 2,  role: "administrateur",  sujet: "Dossier incomplet de Rodrigue",           dateCreation: "2025-05-12" },
  { idConv: 3, idTuteur: 4, idInterlocuteur: 9,  role: "secretaire",      sujet: "Régularisation frais Wilfried",           dateCreation: "2025-05-13" },
];

export const MESSAGES = [
  { idMessage: 1, idConv: 1, expediteur: "tuteur",      contenu: "Bonjour Prof. Koffi, comment se porte Armelle dans votre cours ?",                                          dateEnvoi: "2025-05-10 09:30" },
  { idMessage: 2, idConv: 1, expediteur: "enseignant",  contenu: "Bonjour M. Dossou-Yovo. Armelle est sérieuse et appliquée. Sa dernière note est de 14.5/20. Bonne progression.", dateEnvoi: "2025-05-10 11:15" },
  { idMessage: 3, idConv: 1, expediteur: "tuteur",      contenu: "Merci beaucoup pour cette information rassurante. Je veillerai à ce qu'elle continue sur sa lancée.",         dateEnvoi: "2025-05-10 14:00" },
  { idMessage: 4, idConv: 2, expediteur: "tuteur",      contenu: "Bonjour, le dossier de Rodrigue est marqué incomplet. Quels documents manquent-il ?",                         dateEnvoi: "2025-05-12 08:00" },
  { idMessage: 5, idConv: 2, expediteur: "administrateur", contenu: "Bonjour Mme Hounkpè. Il manque la copie de la carte d'identité et le relevé de L1. Merci de les déposer.", dateEnvoi: "2025-05-12 10:30" },
];

// RD42 : notifications destinées aux tuteurs
export const NOTIFICATIONS = [
  { idNotif: 1, idTuteur: 2, type: "absence",      titre: "Absence enregistrée",          message: "Rodrigue HOUNKPÈ a été marqué absent le lundi 12 mai en Algorithmique.",                    date: "2025-05-12", lu: false },
  { idNotif: 2, idTuteur: 1, type: "note",         titre: "Nouvelle note disponible",      message: "Une note a été enregistrée pour Armelle DOSSOU-YOVO en Algorithmique : 14.5/20.",           date: "2025-05-13", lu: false },
  { idNotif: 3, idTuteur: 4, type: "frais",        titre: "Rappel frais de scolarité",     message: "Les frais de scolarité de Wilfried CAPO-CHICHI sont en attente de règlement.",              date: "2025-05-13", lu: true  },
  { idNotif: 4, idTuteur: 1, type: "bulletin",     titre: "Bulletin disponible",           message: "Le bulletin du Semestre 3 d'Armelle DOSSOU-YOVO est disponible. Moyenne : 14.5/20.",        date: "2025-05-14", lu: false },
  { idNotif: 5, idTuteur: 2, type: "absence",      titre: "Deuxième absence signalée",     message: "Rodrigue HOUNKPÈ a été à nouveau absent le mardi 13 mai en Programmation orientée objet.", date: "2025-05-13", lu: false },
];

// ─────────────────────────────────────────
//  FRAIS DE SCOLARITÉ
// ─────────────────────────────────────────
export const FRAIS = [
  { idFrais: 1, type: "Frais de scolarité L1", montant: 180000, periode: "Annuel", idFiliere: null, description: "Applicable à tous les étudiants en L1" },
  { idFrais: 2, type: "Frais de scolarité L2", montant: 195000, periode: "Annuel", idFiliere: null, description: "Applicable à tous les étudiants en L2" },
  { idFrais: 3, type: "Frais de scolarité L3", montant: 210000, periode: "Annuel", idFiliere: null, description: "Applicable à tous les étudiants en L3" },
  { idFrais: 4, type: "Frais d'inscription",    montant: 25000,  periode: "Unique", idFiliere: null, description: "Frais d'inscription unique à l'entrée" },
  { idFrais: 5, type: "Frais de bibliothèque",  montant: 15000,  periode: "Annuel", idFiliere: null, description: "Accès à la bibliothèque et aux ressources" },
  { idFrais: 6, type: "Frais de laboratoire",   montant: 30000,  periode: "Semestriel", idFiliere: 1, description: "Filière Informatique uniquement" },
];

export const PAIEMENTS = [
  { idPaiement: 1,  idInscription: 1,  idFrais: 1, montantPaye: 195000, datePaiement: "2024-10-02", mode: "Mobile Money", reference: "MTN-2024-001", statut: "Complet"  },
  { idPaiement: 2,  idInscription: 2,  idFrais: 2, montantPaye: 100000, datePaiement: "2024-10-03", mode: "Espèces",      reference: "ESP-2024-002", statut: "Partiel"  },
  { idPaiement: 3,  idInscription: 3,  idFrais: 1, montantPaye: 180000, datePaiement: "2024-10-03", mode: "Mobile Money", reference: "MTN-2024-003", statut: "Complet"  },
  { idPaiement: 4,  idInscription: 6,  idFrais: 3, montantPaye: 210000, datePaiement: "2024-10-06", mode: "Virement",     reference: "VIR-2024-006", statut: "Complet"  },
  { idPaiement: 5,  idInscription: 9,  idFrais: 2, montantPaye: 195000, datePaiement: "2024-10-09", mode: "Mobile Money", reference: "MTN-2024-009", statut: "Complet"  },
  { idPaiement: 6,  idInscription: 10, idFrais: 1, montantPaye: 90000,  datePaiement: "2024-10-10", mode: "Espèces",      reference: "ESP-2024-010", statut: "Partiel"  },
  { idPaiement: 7,  idInscription: 11, idFrais: 1, montantPaye: 180000, datePaiement: "2024-10-11", mode: "Mobile Money", reference: "MTN-2024-011", statut: "Complet"  },
  { idPaiement: 8,  idInscription: 12, idFrais: 2, montantPaye: 100000, datePaiement: "2024-10-12", mode: "Espèces",      reference: "ESP-2024-012", statut: "Partiel"  },
];

// ─────────────────────────────────────────
//  FONCTIONS UTILITAIRES
// ─────────────────────────────────────────

// Trouver un utilisateur par id
export const getUtilisateur   = (id) => UTILISATEURS.find(u => u.idUtilisateur === id);

// Trouver une matière par id
export const getMatiere       = (id) => MATIERES.find(m => m.idMatiere === id);

// Trouver une salle par id
export const getSalle         = (id) => SALLES.find(s => s.idSalle === id);

// Trouver un créneau par id
export const getCreneau       = (id) => CRENEAUX.find(c => c.idCreneau === id);

// Trouver une option par id
export const getOption        = (id) => OPTIONS.find(o => o.idOption === id);

// Trouver une filière par id
export const getFiliere       = (id) => FILIERES.find(f => f.idFiliere === id);

// Trouver un étudiant par id
export const getEtudiant      = (id) => ETUDIANTS.find(e => e.idEtudiant === id);

// Trouver l'inscription d'un étudiant (année en cours)
export const getInscription   = (idEtudiant) => INSCRIPTIONS.find(i => i.idEtudiant === idEtudiant && i.anneeAcademique === "2024-2025");

// Séances d'un enseignant
export const getSeancesEnseignant = (idEnseignant) => SEANCES.filter(s => s.idEnseignant === idEnseignant);

// Séances d'un emploi du temps
export const getSeancesEmploi = (idEmploi) => SEANCES.filter(s => s.idEmploi === idEmploi);

// Listes de présence d'une séance
export const getListesSeance  = (idSeance) => LISTES_PRESENCE.filter(l => l.idSeance === idSeance);

// Présences d'une liste
export const getPresencesListe = (idListe) => PRESENCES.filter(p => p.idListe === idListe);

// Notes d'un étudiant
export const getNotesEtudiant = (idEtudiant) => NOTES.filter(n => n.idEtudiant === idEtudiant);

// Notes d'une évaluation
export const getNotesEval     = (idEval) => NOTES.filter(n => n.idEval === idEval);

// Étudiants d'un tuteur (RD41)
export const getEtudiantsTuteur = (idTuteur) => TUTEUR_ETUDIANT.filter(te => te.idTuteur === idTuteur).map(te => getEtudiant(te.idEtudiant));

// Notifications d'un tuteur
export const getNotifsTuteur  = (idTuteur) => NOTIFICATIONS.filter(n => n.idTuteur === idTuteur);

// Inscriptions d'un centre
export const getInscriptionsCentre = (idCentre) => INSCRIPTIONS.filter(i => i.idCentre === idCentre && i.anneeAcademique === "2024-2025");

// Vérification conflit de salle (RD25)
export const hasConflitSalle = (jour, idCreneau, idSalle, excludeId = null) =>
  SEANCES.some(s => s.jour === jour && s.idCreneau === idCreneau && s.idSalle === idSalle && s.idSeance !== excludeId);

// Vérification conflit enseignant
export const hasConflitEnseignant = (jour, idCreneau, idEnseignant, excludeId = null) =>
  SEANCES.some(s => s.jour === jour && s.idCreneau === idCreneau && s.idEnseignant === idEnseignant && s.idSeance !== excludeId);

// Calcul taux de présence d'un étudiant
export const getTauxPresence = (idEtudiant) => {
  const presences = PRESENCES.filter(p => p.idEtudiant === idEtudiant);
  if (presences.length === 0) return 0;
  const presents = presences.filter(p => p.statut === "Présent").length;
  return Math.round((presents / presences.length) * 100);
};

// Calcul moyenne d'un étudiant pour une matière
export const getMoyenneMatiere = (idEtudiant, idMatiere) => {
  const evals = EVALUATIONS.filter(e => e.idMatiere === idMatiere);
  const notes = evals.map(e => NOTES.find(n => n.idEtudiant === idEtudiant && n.idEval === e.idEval)).filter(Boolean);
  if (notes.length === 0) return null;
  // Pondération : Interro 20% + Devoir 20% + Examen 60%
  const interro = notes.find(n => EVALUATIONS.find(e => e.idEval === n.idEval)?.typeEval === "Interrogation");
  const devoir  = notes.find(n => EVALUATIONS.find(e => e.idEval === n.idEval)?.typeEval === "Devoir");
  const examen  = notes.find(n => EVALUATIONS.find(e => e.idEval === n.idEval)?.typeEval?.includes("Examen"));
  let total = 0, poids = 0;
  if (interro) { total += interro.note * 0.2; poids += 0.2; }
  if (devoir)  { total += devoir.note  * 0.2; poids += 0.2; }
  if (examen)  { total += examen.note  * 0.6; poids += 0.6; }
  return poids > 0 ? Math.round((total / poids) * 10) / 10 : null;
};

// Formater montant en FCFA
export const fCFA = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

// Nom complet
export const nomComplet = (u) => u ? `${u.nom} ${u.prenom}` : "—";

// Initiales
export const initiales = (u) => u ? `${u.nom[0]}${u.prenom[0]}` : "??";