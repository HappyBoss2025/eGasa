import { useState } from "react";
import {
  LayoutDashboard, CalendarDays, Users, DoorOpen, AlertTriangle,
  ClipboardList, Flag, CheckSquare, Bell, Plus, X, Check, Clock, BookOpen, GraduationCap, TrendingUp, Search, Filter,
  LogOut, Eye, Trash2, AlertCircle,
  CheckCircle2, XCircle, Menu, RefreshCw,
  Printer, Download
} from "lucide-react";

// ══════════════════════════════════════════
//  DONNÉES BÉNINOISES RÉELLES
// ══════════════════════════════════════════

const FILIERES = ["Informatique de Gestion", "Gestion des Entreprises", "Comptabilité & Finance", "Marketing & Commerce", "Secrétariat de Direction", "Logistique & Transport"];
const NIVEAUX  = ["L1", "L2", "L3", "M1", "M2"];
const OPTIONS  = ["SIL", "GTR", "GFC", "MKG", "SEC", "LOG"];

const ENSEIGNANTS = [
  { id:1, nom:"Prof. Koffi Anselme",      grade:"Maître de Conférences", matiere:"Algorithmique & Structures de données", filiere:"Informatique de Gestion", heures:18, effectuees:12, tel:"+229 97 23 45 67" },
  { id:2, nom:"Dr. Adjoví Rosine",         grade:"Docteur",               matiere:"Programmation Web",                    filiere:"Informatique de Gestion", heures:15, effectuees:9,  tel:"+229 96 12 34 56" },
  { id:3, nom:"Prof. Dossou-Yovo Marcel",  grade:"Professeur Titulaire",  matiere:"Gestion Financière",                   filiere:"Comptabilité & Finance",  heures:20, effectuees:14, tel:"+229 95 87 65 43" },
  { id:4, nom:"M. Hounkpè Théodore",       grade:"Chargé de Cours",       matiere:"Marketing Stratégique",                filiere:"Marketing & Commerce",    heures:12, effectuees:6,  tel:"+229 97 45 67 89" },
  { id:5, nom:"Mme Agbodjan Félicité",     grade:"Assistante",            matiere:"Comptabilité Générale",                filiere:"Comptabilité & Finance",  heures:16, effectuees:10, tel:"+229 96 78 90 12" },
  { id:6, nom:"Dr. Capo-Chichi Barnabé",   grade:"Docteur",               matiere:"Base de données",                      filiere:"Informatique de Gestion", heures:14, effectuees:8,  tel:"+229 97 56 78 90" },
  { id:7, nom:"Prof. Gnonlonfoun Akossiwa",grade:"Maître de Conférences", matiere:"Droit des Affaires",                   filiere:"Gestion des Entreprises", heures:10, effectuees:7,  tel:"+229 95 34 56 78" },
  { id:8, nom:"M. Zannou Parfait",         grade:"Chargé de Cours",       matiere:"Réseaux & Télécommunications",         filiere:"Informatique de Gestion", heures:16, effectuees:11, tel:"+229 96 90 12 34" },
];

const SALLES = [
  { id:1, nom:"Salle A1",      batiment:"Bâtiment A", capacite:50,  type:"Cours magistral",  statut:"Disponible",  equipements:["Projecteur","Tableau","Climatisation"] },
  { id:2, nom:"Salle A2",      batiment:"Bâtiment A", capacite:50,  type:"Cours magistral",  statut:"Occupée",     equipements:["Projecteur","Tableau","Climatisation"] },
  { id:3, nom:"Salle B1",      batiment:"Bâtiment B", capacite:35,  type:"Travaux dirigés",  statut:"Disponible",  equipements:["Tableau blanc","Climatisation"] },
  { id:4, nom:"Salle B2",      batiment:"Bâtiment B", capacite:35,  type:"Travaux dirigés",  statut:"Maintenance", equipements:["Tableau blanc"] },
  { id:5, nom:"Laboratoire 1", batiment:"Bâtiment C", capacite:30,  type:"Travaux pratiques",statut:"Disponible",  equipements:["30 PC","Projecteur","Internet haut débit"] },
  { id:6, nom:"Laboratoire 2", batiment:"Bâtiment C", capacite:30,  type:"Travaux pratiques",statut:"Occupée",     equipements:["30 PC","Projecteur"] },
  { id:7, nom:"Amphithéâtre",  batiment:"Bâtiment D", capacite:200, type:"Amphi",            statut:"Disponible",  equipements:["Système son","2 Projecteurs","Micros"] },
  { id:8, nom:"Salle Examen",  batiment:"Bâtiment E", capacite:80,  type:"Examen",           statut:"Réservée",    equipements:["Tables individuelles","Surveillance caméra"] },
];

const CRENEAUX = ["07h30–09h30","09h30–11h30","11h30–13h30","13h30–15h30","15h30–17h30","17h30–19h30"];
const JOURS    = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];

const MATIERES_PAR_FILIERE = {
  "Informatique de Gestion": ["Algorithmique","Programmation Web","Base de données","Réseaux","Sécurité informatique","Génie logiciel"],
  "Gestion des Entreprises": ["Management","Droit des Affaires","Économie d'entreprise","RH","Finance d'entreprise"],
  "Comptabilité & Finance":  ["Comptabilité générale","Gestion financière","Fiscalité","Audit","Contrôle de gestion"],
  "Marketing & Commerce":    ["Marketing stratégique","Commerce international","E-commerce","Communication"],
};

const SEANCES_INIT = [
  { id:1,  jour:"Lundi",    creneau:"07h30–09h30", matiere:"Algorithmique",       type:"CM", enseignant:"Prof. Koffi Anselme",     salle:"Salle A1",      filiere:"Informatique de Gestion", niveau:"L2", option:"SIL", valide:true  },
  { id:2,  jour:"Lundi",    creneau:"09h30–11h30", matiere:"Programmation Web",   type:"TD", enseignant:"Dr. Adjoví Rosine",       salle:"Salle B1",      filiere:"Informatique de Gestion", niveau:"L2", option:"SIL", valide:true  },
  { id:3,  jour:"Lundi",    creneau:"13h30–15h30", matiere:"Base de données",     type:"TP", enseignant:"Dr. Capo-Chichi Barnabé", salle:"Laboratoire 1", filiere:"Informatique de Gestion", niveau:"L2", option:"GTR", valide:false },
  { id:4,  jour:"Mardi",    creneau:"07h30–09h30", matiere:"Gestion Financière",  type:"CM", enseignant:"Prof. Dossou-Yovo Marcel",salle:"Amphithéâtre",  filiere:"Comptabilité & Finance",  niveau:"L3", option:"GFC", valide:true  },
  { id:5,  jour:"Mardi",    creneau:"09h30–11h30", matiere:"Comptabilité générale",type:"TD",enseignant:"Mme Agbodjan Félicité",  salle:"Salle B2",      filiere:"Comptabilité & Finance",  niveau:"L1", option:"GFC", valide:false },
  { id:6,  jour:"Mercredi", creneau:"09h30–11h30", matiere:"Marketing stratégique",type:"CM",enseignant:"M. Hounkpè Théodore",   salle:"Salle A2",      filiere:"Marketing & Commerce",    niveau:"L2", option:"MKG", valide:true  },
  { id:7,  jour:"Mercredi", creneau:"13h30–15h30", matiere:"Réseaux",             type:"TP", enseignant:"M. Zannou Parfait",       salle:"Laboratoire 2", filiere:"Informatique de Gestion", niveau:"L3", option:"GTR", valide:true  },
  { id:8,  jour:"Jeudi",    creneau:"07h30–09h30", matiere:"Droit des Affaires",  type:"CM", enseignant:"Prof. Gnonlonfoun Akossiwa",salle:"Salle A1",   filiere:"Gestion des Entreprises", niveau:"L2", option:"SEC", valide:true  },
  { id:9,  jour:"Jeudi",    creneau:"15h30–17h30", matiere:"Algorithmique",       type:"TD", enseignant:"Prof. Koffi Anselme",     salle:"Salle B1",      filiere:"Informatique de Gestion", niveau:"L1", option:"SIL", valide:false },
  { id:10, jour:"Vendredi", creneau:"09h30–11h30", matiere:"Génie logiciel",      type:"CM", enseignant:"Dr. Adjoví Rosine",       salle:"Salle A2",      filiere:"Informatique de Gestion", niveau:"L3", option:"SIL", valide:true  },
  { id:11, jour:"Samedi",   creneau:"07h30–09h30", matiere:"Gestion Financière",  type:"TD", enseignant:"Prof. Dossou-Yovo Marcel",salle:"Salle B1",      filiere:"Comptabilité & Finance",  niveau:"L2", option:"GFC", valide:true  },
];

const CONFLITS_INIT = [
  { id:1, type:"Double réservation salle",  description:"Salle A2 réservée deux fois le Mercredi 09h30–11h30", enseignants:["Dr. Adjoví Rosine","M. Hounkpè Théodore"],  statut:"En cours",  priorite:"Haute",  date:"14/05/2025" },
  { id:2, type:"Chevauchement enseignant",  description:"Prof. Koffi Anselme planifié sur deux filières simultanément le Jeudi", enseignants:["Prof. Koffi Anselme"],statut:"Résolu",    priorite:"Haute",  date:"10/05/2025" },
  { id:3, type:"Dépassement volume horaire",description:"M. Hounkpè Théodore a dépassé son quota de 12h hebdomadaires",         enseignants:["M. Hounkpè Théodore"], statut:"En cours",  priorite:"Moyenne",date:"13/05/2025" },
  { id:4, type:"Salle inadaptée",           description:"TP Base de données programmé en Salle B2 (pas d'ordinateurs)",         enseignants:["Dr. Capo-Chichi Barnabé"],statut:"En cours",priorite:"Haute",  date:"14/05/2025" },
  { id:5, type:"Absence signalée",          description:"Mme Agbodjan Félicité absente, séance non remplacée le Mardi",         enseignants:["Mme Agbodjan Félicité"],  statut:"Résolu",  priorite:"Moyenne",date:"08/05/2025" },
];

const ABSENCES_INIT = [
  { id:1, enseignant:"Mme Agbodjan Félicité",  matiere:"Comptabilité générale", jour:"Mardi",    creneau:"09h30–11h30", salle:"Salle B2",  filiere:"Comptabilité & Finance",  motif:"Maladie",        statut:"Justifiée",   remplacement:"Aucun" },
  { id:2, enseignant:"M. Hounkpè Théodore",    matiere:"Marketing stratégique", jour:"Vendredi", creneau:"13h30–15h30", salle:"Salle A1",  filiere:"Marketing & Commerce",    motif:"Non communiqué", statut:"Injustifiée",  remplacement:"Aucun" },
  { id:3, enseignant:"M. Zannou Parfait",       matiere:"Réseaux",               jour:"Lundi",    creneau:"15h30–17h30", salle:"Labo 1",    filiere:"Informatique de Gestion", motif:"Déplacement",    statut:"Justifiée",   remplacement:"Dr. Capo-Chichi" },
  { id:4, enseignant:"Prof. Koffi Anselme",    matiere:"Algorithmique",          jour:"Samedi",   creneau:"07h30–09h30", salle:"Salle B1",  filiere:"Informatique de Gestion", motif:"Conférence",     statut:"Justifiée",   remplacement:"Aucun" },
];

const SIGNALEMENTS_INIT = [
  { id:1, titre:"Climatisation en panne — Salle A1",    categorie:"Infrastructure", description:"La climatisation de la Salle A1 est hors service depuis le lundi 12 mai. Les cours se tiennent dans des conditions difficiles.", date:"12/05/2025", statut:"En traitement", urgence:"Haute"   },
  { id:2, titre:"Projecteur défectueux — Labo 1",      categorie:"Équipement",     description:"Le projecteur du Laboratoire 1 ne s'allume plus. Affecte les cours de Base de données et Réseaux.",                            date:"13/05/2025", statut:"En attente",    urgence:"Moyenne" },
  { id:3, titre:"Étudiant perturbateur — L2 Info",     categorie:"Discipline",     description:"Un étudiant de L2 Informatique perturbe régulièrement les cours du Prof. Koffi. Demande d'intervention.",                       date:"14/05/2025", statut:"Traité",        urgence:"Faible"  },
];

const NOTIFICATIONS_INIT = [
  { id:1, type:"conflit",  titre:"Conflit salle détecté",         message:"Salle A2 doublement réservée le Mercredi 09h30",   heure:"Il y a 10 min",  lu:false },
  { id:2, type:"absence",  titre:"Absence non justifiée",          message:"M. Hounkpè absent vendredi — séance non couverte", heure:"Il y a 1h",      lu:false },
  { id:3, type:"valider",  titre:"Séance à valider",              message:"3 séances en attente de validation",               heure:"Il y a 2h",      lu:false },
  { id:4, type:"info",     titre:"Planning mis à jour",           message:"Emploi du temps S1 modifié par l'administration",  heure:"Hier 16h30",     lu:true  },
  { id:5, type:"succes",   titre:"Conflit résolu",                message:"Chevauchement Prof. Koffi corrigé avec succès",    heure:"Hier 14h00",     lu:true  },
];

// ══════════════════════════════════════════
//  COULEURS TYPES SÉANCES
// ══════════════════════════════════════════
const TYPE_COLOR = {
  CM: { bg:"#EEF0FA", border:"#1B2B6B", text:"#1B2B6B", badge:"rgba(27,43,107,0.12)" },
  TD: { bg:"#EEF8F2", border:"#1A6B3C", text:"#1A6B3C", badge:"rgba(26,107,60,0.12)"  },
  TP: { bg:"#FBF4EE", border:"#7B4B1A", text:"#7B4B1A", badge:"rgba(123,75,26,0.12)"  },
};
const STATUT_COLOR = {
  "Disponible":  { bg:"#EEF8F2", text:"#1A6B3C" },
  "Occupée":     { bg:"#FEF0EF", text:"#C8281E" },
  "Maintenance": { bg:"#FBF4EE", text:"#7B4B1A" },
  "Réservée":    { bg:"#EEF0FA", text:"#1B2B6B" },
  "En cours":    { bg:"#FEF0EF", text:"#C8281E" },
  "Résolu":      { bg:"#EEF8F2", text:"#1A6B3C" },
  "Justifiée":   { bg:"#EEF8F2", text:"#1A6B3C" },
  "Injustifiée": { bg:"#FEF0EF", text:"#C8281E" },
  "En traitement":{ bg:"#FBF4EE",text:"#7B4B1A" },
  "En attente":  { bg:"#EEF0FA", text:"#1B2B6B" },
  "Traité":      { bg:"#EEF8F2", text:"#1A6B3C" },
  "Haute":       { bg:"#FEF0EF", text:"#C8281E" },
  "Moyenne":     { bg:"#FBF4EE", text:"#7B4B1A" },
  "Faible":      { bg:"#EEF0FA", text:"#1B2B6B" },
};

function Badge({ label, type }) {
  const s = STATUT_COLOR[label] || { bg:"#F0F0F0", text:"#666" };
  return (
    <span style={{
      padding:"3px 10px", borderRadius:100,
      fontSize:11, fontWeight:700,
      background: type === "type" ? (TYPE_COLOR[label]?.badge || s.bg) : s.bg,
      color: type === "type" ? (TYPE_COLOR[label]?.text || s.text) : s.text,
    }}>{label}</span>
  );
}

// ══════════════════════════════════════════
//  COMPOSANT PRINCIPAL
// ══════════════════════════════════════════
export default function Surveillant() {
  const [page, setPage]           = useState("dashboard");
  const [sidebarOpen, setSidebar] = useState(true);
  const [seances, setSeances]     = useState(SEANCES_INIT);
  const [conflits, setConflits]   = useState(CONFLITS_INIT);
  const [absences]                = useState(ABSENCES_INIT);
  const [signalements, setSignalements] = useState(SIGNALEMENTS_INIT);
  const [notifs, setNotifs]       = useState(NOTIFICATIONS_INIT);
  const [modalSeance, setModalSeance]   = useState(false);
  const [modalSignal, setModalSignal]   = useState(false);
  const [filterFiliere, setFilterFiliere] = useState("Toutes");
  const [filterJour, setFilterJour]       = useState("Tous");
  const [searchEns, setSearchEns]         = useState("");

  // Nouvelle séance form
  const [form, setForm] = useState({
    jour:"Lundi", creneau:"07h30–09h30", filiere:"Informatique de Gestion",
    matiere:"", type:"CM", enseignant:"", salle:"", niveau:"L1", option:"SIL",
  });
  const [formSignal, setFormSignal] = useState({ titre:"", categorie:"Infrastructure", description:"", urgence:"Moyenne" });

  const nonLus = notifs.filter(n => !n.lu).length;

  const NAV = [
    { id:"dashboard",   label:"Tableau de bord",        icon:<LayoutDashboard size={18}/> },
    { id:"timetable",   label:"Emploi du temps",         icon:<CalendarDays size={18}/> },
    { id:"enseignants", label:"Affectation enseignants", icon:<GraduationCap size={18}/> },
    { id:"salles",      label:"Affectation salles",       icon:<DoorOpen size={18}/> },
    { id:"conflits",    label:"Détection conflits",       icon:<AlertTriangle size={18}/> },
    { id:"absences",    label:"Suivi des absences",       icon:<ClipboardList size={18}/> },
    { id:"signalements",label:"Signalements",             icon:<Flag size={18}/> },
    { id:"notifications",label:"Notifications",           icon:<Bell size={18}/>, badge: nonLus },
  ];

  const addSeance = () => {
    if (!form.matiere || !form.enseignant || !form.salle) return;
    const conflit = seances.find(s => s.jour===form.jour && s.creneau===form.creneau && s.salle===form.salle);
    if (conflit) { alert(`⚠️ Conflit : ${form.salle} déjà occupée ce créneau par ${conflit.enseignant}`); return; }
    setSeances(prev => [...prev, { ...form, id: Date.now(), valide:false }]);
    setModalSeance(false);
    setForm({ jour:"Lundi", creneau:"07h30–09h30", filiere:"Informatique de Gestion", matiere:"", type:"CM", enseignant:"", salle:"", niveau:"L1", option:"SIL" });
  };

  const validerSeance = (id) => setSeances(prev => prev.map(s => s.id===id ? {...s, valide:true} : s));
  const supprimerSeance = (id) => setSeances(prev => prev.filter(s => s.id!==id));
  const resoudreConflit = (id) => setConflits(prev => prev.map(c => c.id===id ? {...c, statut:"Résolu"} : c));
  const marquerLu = (id) => setNotifs(prev => prev.map(n => n.id===id ? {...n, lu:true} : n));
  const ajouterSignalement = () => {
    if (!formSignal.titre || !formSignal.description) return;
    setSignalements(prev => [...prev, { ...formSignal, id:Date.now(), date:"14/05/2025", statut:"En attente" }]);
    setModalSignal(false);
    setFormSignal({ titre:"", categorie:"Infrastructure", description:"", urgence:"Moyenne" });
  };

  const seancesFiltrees = seances
    .filter(s => filterFiliere === "Toutes" || s.filiere === filterFiliere)
    .filter(s => filterJour === "Tous" || s.jour === filterJour);

  const enseignantsFiltres = ENSEIGNANTS.filter(e =>
    e.nom.toLowerCase().includes(searchEns.toLowerCase()) ||
    e.matiere.toLowerCase().includes(searchEns.toLowerCase())
  );

  // ── Styles globaux ──
  const S = {
    page:    { flex:1, overflowY:"auto", padding:"28px 32px", background:"#F4F6FB" },
    card:    { background:"#fff", borderRadius:14, border:"1px solid #E8EAF0", boxShadow:"0 2px 12px rgba(27,43,107,0.06)", padding:"24px" },
    cardSm:  { background:"#fff", borderRadius:12, border:"1px solid #E8EAF0", boxShadow:"0 1px 8px rgba(27,43,107,0.05)", padding:"18px" },
    th:      { padding:"11px 14px", fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1.2px", borderBottom:"1px solid #E8EAF0", textAlign:"left", whiteSpace:"nowrap" },
    td:      { padding:"12px 14px", fontSize:13, color:"#1A1A2E", borderBottom:"1px solid #F0F2F8", verticalAlign:"middle" },
    input:   { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", color:"#1A1A2E", background:"#FAFAFA" },
    select:  { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", color:"#1A1A2E", background:"#FAFAFA", cursor:"pointer" },
    label:   { fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" },
    section: { fontSize:18, fontWeight:700, color:"#1A1A2E", marginBottom:20 },
    btnPrim: { display:"inline-flex", alignItems:"center", gap:8, padding:"10px 20px", background:"#1B2B6B", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"all .18s" },
    btnRed:  { display:"inline-flex", alignItems:"center", gap:8, padding:"10px 20px", background:"#C8281E", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif" },
    btnGhost:{ display:"inline-flex", alignItems:"center", gap:7, padding:"9px 16px", background:"transparent", color:"#6B6E8A", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" },
  };

  // ══════════════════════════════════════════
  //  PAGES
  // ══════════════════════════════════════════

  // ── DASHBOARD ──
  const PageDashboard = () => {
    const aValider  = seances.filter(s => !s.valide).length;
    const conflitsOuverts = conflits.filter(c => c.statut !== "Résolu").length;
    const heuresPlacees = seances.length * 2;
    const kpis = [
      { label:"Séances planifiées", val:seances.length,    icon:<CalendarDays size={22} color="#1B2B6B"/>,  bg:"#EEF0FA", c:"#1B2B6B", sub:`${seances.filter(s=>s.valide).length} validées` },
      { label:"À valider",          val:aValider,           icon:<Clock size={22} color="#C8281E"/>,         bg:"#FEF0EF", c:"#C8281E", sub:"En attente de confirmation" },
      { label:"Conflits ouverts",   val:conflitsOuverts,   icon:<AlertTriangle size={22} color="#7B4B1A"/>, bg:"#FBF4EE", c:"#7B4B1A", sub:`${conflits.length} total détectés` },
      { label:"Heures planifiées",  val:`${heuresPlacees}h`,icon:<TrendingUp size={22} color="#1A6B3C"/>,   bg:"#EEF8F2", c:"#1A6B3C", sub:"Cette semaine" },
    ];
    const prochainesSeances = seances.slice(0,4);
    return (
      <div style={S.page}>
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Tableau de bord</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>Mercredi 14 mai 2025 · UATM GASA Formation</div>
        </div>

        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
          {kpis.map(k => (
            <div key={k.label} style={S.card}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:k.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{k.icon}</div>
                <span style={{ fontSize:11, fontWeight:700, color:k.c, background:k.bg, padding:"3px 9px", borderRadius:100 }}>Sem. actuelle</span>
              </div>
              <div style={{ fontSize:32, fontWeight:800, color:k.c, lineHeight:1 }}>{k.val}</div>
              <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E", marginTop:4 }}>{k.label}</div>
              <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:16 }}>
          {/* Grille emploi du temps résumée */}
          <div style={S.card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#1A1A2E" }}>Semaine en cours — L2 Informatique</div>
              <button style={S.btnGhost} onClick={() => setPage("timetable")}><Eye size={14}/> Voir tout</button>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                <thead>
                  <tr>
                    <th style={{ ...S.th, width:110 }}>Créneau</th>
                    {JOURS.map(j => <th key={j} style={S.th}>{j}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CRENEAUX.slice(0,4).map(cr => (
                    <tr key={cr}>
                      <td style={{ ...S.td, fontSize:11, fontWeight:700, color:"#6B6E8A" }}>{cr}</td>
                      {JOURS.map(j => {
                        const s = seances.find(x => x.jour===j && x.creneau===cr && x.filiere==="Informatique de Gestion");
                        return (
                          <td key={j} style={{ ...S.td, padding:4 }}>
                            {s && (
                              <div style={{ background:TYPE_COLOR[s.type].bg, border:`1.5px solid ${TYPE_COLOR[s.type].border}20`, borderRadius:8, padding:"6px 8px" }}>
                                <div style={{ fontSize:11, fontWeight:700, color:TYPE_COLOR[s.type].text }}>{s.matiere}</div>
                                <div style={{ fontSize:10, color:"#6B6E8A", marginTop:1 }}>{s.salle}</div>
                                <div style={{ display:"flex", gap:4, marginTop:3, alignItems:"center" }}>
                                  <Badge label={s.type} type="type"/>
                                  {!s.valide && <span style={{ fontSize:9, color:"#C8281E", fontWeight:700 }}>• À valider</span>}
                                </div>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Panel droit */}
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {/* Prochaines séances */}
            <div style={S.card}>
              <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E", marginBottom:14 }}>Prochaines séances</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {prochainesSeances.map(s => (
                  <div key={s.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 12px", background:"#F8F9FD", borderRadius:10 }}>
                    <div style={{ width:38, height:38, borderRadius:9, background:TYPE_COLOR[s.type].bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <BookOpen size={16} color={TYPE_COLOR[s.type].text}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.matiere}</div>
                      <div style={{ fontSize:11, color:"#6B6E8A" }}>{s.jour} · {s.creneau}</div>
                    </div>
                    <Badge label={s.type} type="type"/>
                  </div>
                ))}
              </div>
            </div>

            {/* Alertes */}
            <div style={S.card}>
              <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E", marginBottom:14 }}>Alertes actives</div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {conflits.filter(c=>c.statut!=="Résolu").slice(0,3).map(c => (
                  <div key={c.id} style={{ display:"flex", gap:10, padding:"10px 12px", background:"#FEF9F9", border:"1px solid #FADADB", borderRadius:10 }}>
                    <AlertCircle size={16} color="#C8281E" style={{ flexShrink:0, marginTop:1 }}/>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E" }}>{c.type}</div>
                      <div style={{ fontSize:11, color:"#6B6E8A", marginTop:1 }}>{c.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── EMPLOI DU TEMPS ──
  const PageTimetable = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Emploi du temps</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>Semaine du 12 au 17 mai 2025</div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button style={S.btnGhost}><Printer size={14}/> Imprimer</button>
          <button style={S.btnGhost}><Download size={14}/> Exporter</button>
          <button style={S.btnPrim} onClick={()=>setModalSeance(true)}><Plus size={15}/> Ajouter une séance</button>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ ...S.card, marginBottom:16, padding:16, display:"flex", gap:12, alignItems:"center" }}>
        <Filter size={15} color="#6B6E8A"/>
        <select style={{ ...S.select, width:220 }} value={filterFiliere} onChange={e=>setFilterFiliere(e.target.value)}>
          <option>Toutes</option>
          {FILIERES.map(f=><option key={f}>{f}</option>)}
        </select>
        <select style={{ ...S.select, width:150 }} value={filterJour} onChange={e=>setFilterJour(e.target.value)}>
          <option>Tous</option>
          {JOURS.map(j=><option key={j}>{j}</option>)}
        </select>
        <div style={{ fontSize:12, color:"#6B6E8A", marginLeft:"auto" }}>{seancesFiltrees.length} séance(s) affichée(s)</div>
      </div>

      {/* Légende */}
      <div style={{ display:"flex", gap:16, marginBottom:16 }}>
        {["CM","TD","TP"].map(t=>(
          <div key={t} style={{ display:"flex", alignItems:"center", gap:7 }}>
            <div style={{ width:14, height:14, borderRadius:3, background:TYPE_COLOR[t].bg, border:`2px solid ${TYPE_COLOR[t].border}` }}/>
            <span style={{ fontSize:12, fontWeight:700, color:TYPE_COLOR[t].text }}>{t}</span>
          </div>
        ))}
        <div style={{ display:"flex", alignItems:"center", gap:7, marginLeft:8 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#C8281E" }}/>
          <span style={{ fontSize:12, color:"#C8281E", fontWeight:600 }}>À valider</span>
        </div>
      </div>

      {/* Grille */}
      <div style={{ ...S.card, overflowX:"auto", padding:0 }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#1B2B6B" }}>
              <th style={{ ...S.th, color:"rgba(255,255,255,0.7)", background:"transparent", width:130, padding:"14px 16px" }}>Créneau</th>
              {JOURS.map(j=><th key={j} style={{ ...S.th, color:"#fff", background:"transparent", textAlign:"center", padding:"14px 8px" }}>{j}</th>)}
            </tr>
          </thead>
          <tbody>
            {CRENEAUX.map(cr => (
              <tr key={cr} style={{ borderBottom:"1px solid #F0F2F8" }}>
                <td style={{ ...S.td, fontWeight:700, fontSize:11, color:"#6B6E8A", background:"#F8F9FD", borderRight:"1px solid #E8EAF0" }}>{cr}</td>
                {JOURS.map(j => {
                  const ss = seancesFiltrees.filter(x=>x.jour===j && x.creneau===cr);
                  return (
                    <td key={j} style={{ ...S.td, verticalAlign:"top", padding:4, minWidth:120 }}>
                      <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
                        {ss.map(s=>(
                          <div key={s.id} style={{
                            background:TYPE_COLOR[s.type].bg,
                            border:`1.5px solid ${TYPE_COLOR[s.type].border}30`,
                            borderLeft:`3px solid ${TYPE_COLOR[s.type].border}`,
                            borderRadius:8, padding:"7px 9px", position:"relative",
                          }}>
                            <div style={{ fontSize:11, fontWeight:700, color:TYPE_COLOR[s.type].text }}>{s.matiere}</div>
                            <div style={{ fontSize:10, color:"#6B6E8A", marginTop:1 }}>{s.enseignant.split(" ").slice(-1)[0]}</div>
                            <div style={{ fontSize:10, color:"#6B6E8A" }}>{s.salle}</div>
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:5 }}>
                              <Badge label={s.type} type="type"/>
                              <div style={{ display:"flex", gap:4 }}>
                                {!s.valide && (
                                  <button onClick={()=>validerSeance(s.id)} style={{ background:"#EEF8F2", border:"none", borderRadius:5, width:22, height:22, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                                    <CheckCircle2 size={13} color="#1A6B3C"/>
                                  </button>
                                )}
                                <button onClick={()=>supprimerSeance(s.id)} style={{ background:"#FEF0EF", border:"none", borderRadius:5, width:22, height:22, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                                  <Trash2 size={12} color="#C8281E"/>
                                </button>
                              </div>
                            </div>
                            {!s.valide && <div style={{ position:"absolute", top:6, right:6, width:6, height:6, borderRadius:"50%", background:"#C8281E" }}/>}
                          </div>
                        ))}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ── ENSEIGNANTS ──
  const PageEnseignants = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Affectation des enseignants</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>{ENSEIGNANTS.length} enseignants · Année 2024–2025</div>
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <div style={{ position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
            <input style={{ ...S.input, width:260, paddingLeft:36 }} placeholder="Rechercher un enseignant..." value={searchEns} onChange={e=>setSearchEns(e.target.value)}/>
          </div>
        </div>
      </div>
      <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8F9FD" }}>
              <th style={S.th}>Enseignant</th>
              <th style={S.th}>Grade</th>
              <th style={S.th}>Matière</th>
              <th style={S.th}>Filière</th>
              <th style={S.th}>Volume horaire</th>
              <th style={S.th}>Avancement</th>
              <th style={S.th}>Contact</th>
            </tr>
          </thead>
          <tbody>
            {enseignantsFiltres.map(e => {
              const pct = Math.round((e.effectuees/e.heures)*100);
              const over = e.effectuees >= e.heures;
              return (
                <tr key={e.id} style={{ transition:"background .15s" }} onMouseEnter={ev=>ev.currentTarget.style.background="#F8F9FD"} onMouseLeave={ev=>ev.currentTarget.style.background=""}>
                  <td style={S.td}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:36, height:36, borderRadius:10, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:"#1B2B6B" }}>
                        {e.nom.split(" ").find(w=>w.length>2)?.[0]}{e.nom.split(" ").slice(-1)[0][0]}
                      </div>
                      <div>
                        <div style={{ fontSize:13, fontWeight:700, color:"#1A1A2E" }}>{e.nom}</div>
                      </div>
                    </div>
                  </td>
                  <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{e.grade}</span></td>
                  <td style={S.td}><span style={{ fontSize:12, fontWeight:600, color:"#1A1A2E" }}>{e.matiere}</span></td>
                  <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{e.filiere}</span></td>
                  <td style={S.td}>
                    <span style={{ fontWeight:700, color: over?"#C8281E":"#1A1A2E" }}>{e.effectuees}h</span>
                    <span style={{ color:"#6B6E8A", fontSize:11 }}> / {e.heures}h</span>
                  </td>
                  <td style={S.td}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ flex:1, height:7, borderRadius:100, background:"#E8EAF0", overflow:"hidden" }}>
                        <div style={{ width:`${Math.min(pct,100)}%`, height:"100%", background: over?"#C8281E": pct>70?"#1A6B3C":"#1B2B6B", borderRadius:100, transition:"width .5s" }}/>
                      </div>
                      <span style={{ fontSize:11, fontWeight:700, color: over?"#C8281E":"#1A1A2E", minWidth:32 }}>{pct}%</span>
                    </div>
                  </td>
                  <td style={S.td}><span style={{ fontSize:11, color:"#1B2B6B", fontWeight:600 }}>{e.tel}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ── SALLES ──
  const PageSalles = () => (
    <div style={S.page}>
      <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif", marginBottom:6 }}>Affectation des salles</div>
      <div style={{ fontSize:13, color:"#6B6E8A", marginBottom:24 }}>{SALLES.length} espaces · Campus UATM GASA</div>

      {/* Stats rapides */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {[
          { label:"Disponibles", val:SALLES.filter(s=>s.statut==="Disponible").length, c:"#1A6B3C", bg:"#EEF8F2" },
          { label:"Occupées",    val:SALLES.filter(s=>s.statut==="Occupée").length,    c:"#C8281E", bg:"#FEF0EF" },
          { label:"Maintenance", val:SALLES.filter(s=>s.statut==="Maintenance").length,c:"#7B4B1A", bg:"#FBF4EE" },
          { label:"Capacité totale", val:SALLES.reduce((a,s)=>a+s.capacite,0)+" places", c:"#1B2B6B", bg:"#EEF0FA" },
        ].map(k=>(
          <div key={k.label} style={{ ...S.cardSm, textAlign:"center" }}>
            <div style={{ fontSize:26, fontWeight:800, color:k.c }}>{k.val}</div>
            <div style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginTop:3 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8F9FD" }}>
              <th style={S.th}>Salle</th>
              <th style={S.th}>Bâtiment</th>
              <th style={S.th}>Type</th>
              <th style={S.th}>Capacité</th>
              <th style={S.th}>Équipements</th>
              <th style={S.th}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {SALLES.map(s=>(
              <tr key={s.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                <td style={S.td}><span style={{ fontWeight:700, color:"#1A1A2E" }}>{s.nom}</span></td>
                <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{s.batiment}</span></td>
                <td style={S.td}><span style={{ fontSize:12 }}>{s.type}</span></td>
                <td style={S.td}>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <Users size={13} color="#6B6E8A"/>
                    <span style={{ fontWeight:700 }}>{s.capacite}</span>
                  </div>
                </td>
                <td style={S.td}>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    {s.equipements.map(eq=>(
                      <span key={eq} style={{ fontSize:10, fontWeight:600, padding:"2px 8px", background:"#EEF0FA", color:"#1B2B6B", borderRadius:100 }}>{eq}</span>
                    ))}
                  </div>
                </td>
                <td style={S.td}><Badge label={s.statut}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ── CONFLITS ──
  const PageConflits = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Détection des conflits</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>{conflits.filter(c=>c.statut!=="Résolu").length} conflit(s) actif(s) · {conflits.length} total</div>
        </div>
        <button style={S.btnGhost} onClick={()=>setConflits(CONFLITS_INIT)}><RefreshCw size={14}/> Relancer l'analyse</button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {conflits.map(c=>(
          <div key={c.id} style={{ ...S.card, borderLeft:`4px solid ${c.statut==="Résolu"?"#1A6B3C":"#C8281E"}`, padding:"18px 20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                  <AlertTriangle size={16} color={c.statut==="Résolu"?"#1A6B3C":"#C8281E"}/>
                  <span style={{ fontSize:14, fontWeight:800, color:"#1A1A2E" }}>{c.type}</span>
                  <Badge label={c.priorite}/>
                  <Badge label={c.statut}/>
                </div>
                <p style={{ fontSize:13, color:"#6B6E8A", lineHeight:1.6, marginBottom:10 }}>{c.description}</p>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {c.enseignants.map(e=>(
                    <div key={e} style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px", background:"#EEF0FA", borderRadius:100 }}>
                      <GraduationCap size={12} color="#1B2B6B"/>
                      <span style={{ fontSize:11, fontWeight:700, color:"#1B2B6B" }}>{e}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ textAlign:"right", marginLeft:20 }}>
                <div style={{ fontSize:11, color:"#6B6E8A", marginBottom:10 }}>{c.date}</div>
                {c.statut !== "Résolu" && (
                  <button style={S.btnPrim} onClick={()=>resoudreConflit(c.id)}>
                    <Check size={14}/> Marquer résolu
                  </button>
                )}
                {c.statut === "Résolu" && (
                  <div style={{ display:"flex", alignItems:"center", gap:6, color:"#1A6B3C", fontWeight:700, fontSize:13 }}>
                    <CheckCircle2 size={16}/> Résolu
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── ABSENCES ──
  const PageAbsences = () => (
    <div style={S.page}>
      <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif", marginBottom:6 }}>Suivi des absences</div>
      <div style={{ fontSize:13, color:"#6B6E8A", marginBottom:24 }}>{absences.length} absence(s) enregistrée(s) cette semaine</div>
      <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8F9FD" }}>
              <th style={S.th}>Enseignant</th>
              <th style={S.th}>Matière</th>
              <th style={S.th}>Jour & Créneau</th>
              <th style={S.th}>Salle</th>
              <th style={S.th}>Filière</th>
              <th style={S.th}>Motif</th>
              <th style={S.th}>Statut</th>
              <th style={S.th}>Remplacement</th>
            </tr>
          </thead>
          <tbody>
            {absences.map(a=>(
              <tr key={a.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                <td style={S.td}><span style={{ fontWeight:700, fontSize:12 }}>{a.enseignant}</span></td>
                <td style={S.td}><span style={{ fontSize:12 }}>{a.matiere}</span></td>
                <td style={S.td}><span style={{ fontSize:12 }}>{a.jour}<br/><span style={{ color:"#6B6E8A", fontSize:11 }}>{a.creneau}</span></span></td>
                <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{a.salle}</span></td>
                <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{a.filiere}</span></td>
                <td style={S.td}><span style={{ fontSize:12 }}>{a.motif}</span></td>
                <td style={S.td}><Badge label={a.statut}/></td>
                <td style={S.td}><span style={{ fontSize:12, color: a.remplacement!=="Aucun"?"#1A6B3C":"#6B6E8A", fontWeight: a.remplacement!=="Aucun"?700:400 }}>{a.remplacement}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ── SIGNALEMENTS ──
  const PageSignalements = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Signalements & Anomalies</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>{signalements.length} signalement(s) enregistré(s)</div>
        </div>
        <button style={S.btnPrim} onClick={()=>setModalSignal(true)}><Plus size={15}/> Nouveau signalement</button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {signalements.map(s=>(
          <div key={s.id} style={{ ...S.card, padding:"18px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:8 }}>
                  <Flag size={15} color="#C8281E"/>
                  <span style={{ fontSize:14, fontWeight:800, color:"#1A1A2E" }}>{s.titre}</span>
                  <Badge label={s.urgence}/>
                  <Badge label={s.statut}/>
                </div>
                <p style={{ fontSize:13, color:"#6B6E8A", lineHeight:1.65, marginBottom:8 }}>{s.description}</p>
                <div style={{ display:"flex", gap:12, fontSize:11, color:"#6B6E8A" }}>
                  <span>📂 {s.categorie}</span>
                  <span>📅 {s.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── NOTIFICATIONS ──
  const PageNotifications = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" }}>Notifications</div>
          <div style={{ fontSize:13, color:"#6B6E8A", marginTop:3 }}>{nonLus} non lue(s)</div>
        </div>
        <button style={S.btnGhost} onClick={()=>setNotifs(prev=>prev.map(n=>({...n,lu:true})))}>
          <CheckSquare size={14}/> Tout marquer lu
        </button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {notifs.map(n=>{
          const ic = { conflit:<AlertTriangle size={18} color="#C8281E"/>, absence:<XCircle size={18} color="#7B4B1A"/>, valider:<Clock size={18} color="#1B2B6B"/>, info:<Bell size={18} color="#6B6E8A"/>, succes:<CheckCircle2 size={18} color="#1A6B3C"/> };
          const ibg = { conflit:"#FEF0EF", absence:"#FBF4EE", valider:"#EEF0FA", info:"#F8F9FD", succes:"#EEF8F2" };
          return (
            <div key={n.id} style={{ ...S.card, padding:"16px 20px", opacity: n.lu?0.6:1, borderLeft: n.lu?"none":"3px solid #1B2B6B" }} onClick={()=>marquerLu(n.id)}>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <div style={{ width:40, height:40, borderRadius:11, background:ibg[n.type], display:"flex", alignItems:"center", justifyContent:"center" }}>{ic[n.type]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#1A1A2E" }}>{n.titre}</div>
                  <div style={{ fontSize:12, color:"#6B6E8A", marginTop:2 }}>{n.message}</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
                  <span style={{ fontSize:11, color:"#6B6E8A" }}>{n.heure}</span>
                  {!n.lu && <div style={{ width:8, height:8, borderRadius:"50%", background:"#1B2B6B" }}/>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const PAGES = { dashboard:<PageDashboard/>, timetable:<PageTimetable/>, enseignants:<PageEnseignants/>, salles:<PageSalles/>, conflits:<PageConflits/>, absences:<PageAbsences/>, signalements:<PageSignalements/>, notifications:<PageNotifications/> };

  // ══════════════════════════════════════════
  //  RENDER PRINCIPAL
  // ══════════════════════════════════════════
  return (
    <div style={{ width:"100vw", height:"100vh", display:"flex", overflow:"hidden", fontFamily:"'Outfit',sans-serif", background:"#F4F6FB" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#D0D3E8; border-radius:10px; }
        button:hover { opacity:.92; }
      `}</style>

      {/* ── SIDEBAR ── */}
      <aside style={{
        width: sidebarOpen ? 240 : 68, flexShrink:0,
        height:"100vh", background:"#1B2B6B",
        display:"flex", flexDirection:"column",
        transition:"width .25s ease",
        overflow:"hidden",
        position:"relative", zIndex:20,
        boxShadow:"2px 0 20px rgba(27,43,107,0.18)",
      }}>
        {/* Logo */}
        <div style={{ padding:"0 16px", height:64, display:"flex", alignItems:"center", gap:12, borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
          <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <img src="/logo_uatm.png" alt="Logo" style={{ width:28, height:28, objectFit:"contain" }} onError={e=>{e.target.style.display="none"; e.target.nextSibling.style.display="flex";}}/>
            <span style={{ display:"none", fontSize:14, fontWeight:800, color:"#fff" }}>eG</span>
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize:16, fontWeight:800, color:"#fff", letterSpacing:"-.3px" }}>e-GASA</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.45)", letterSpacing:"1.5px", textTransform:"uppercase" }}>UATM · Académique</div>
            </div>
          )}
          <button onClick={()=>setSidebar(!sidebarOpen)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.08)", border:"none", borderRadius:7, width:30, height:30, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <Menu size={15} color="rgba(255,255,255,0.7)"/>
          </button>
        </div>

        {/* Profil */}
        <div style={{ padding:"14px 16px", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:"#fff", flexShrink:0 }}>SV</div>
            {sidebarOpen && (
              <div>
                <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>Jean-Baptiste Vodounou</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)" }}>Surveillant général</div>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, overflowY:"auto", padding:"10px 8px" }}>
          {sidebarOpen && <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.3)", letterSpacing:"1.8px", textTransform:"uppercase", padding:"8px 10px 6px" }}>Navigation</div>}
          {NAV.map(n=>{
            const active = page === n.id;
            return (
              <button key={n.id} onClick={()=>setPage(n.id)} style={{
                width:"100%", display:"flex", alignItems:"center", gap:12,
                padding: sidebarOpen ? "10px 12px":"10px", marginBottom:2,
                background: active ? "rgba(255,255,255,0.14)" : "transparent",
                border:"none", borderRadius:9, cursor:"pointer",
                color: active ? "#fff" : "rgba(255,255,255,0.55)",
                fontFamily:"'Outfit',sans-serif",
                fontSize:13, fontWeight: active ? 700 : 500,
                textAlign:"left", transition:"all .15s",
                position:"relative",
              }}>
                <span style={{ flexShrink:0, color: active ? "#fff":"rgba(255,255,255,0.5)" }}>{n.icon}</span>
                {sidebarOpen && <span style={{ flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{n.label}</span>}
                {n.badge > 0 && (
                  <span style={{ background:"#C8281E", color:"#fff", fontSize:10, fontWeight:800, padding:"1px 6px", borderRadius:100, marginLeft:"auto", flexShrink:0 }}>
                    {n.badge}
                  </span>
                )}
                {active && <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", width:3, height:20, background:"#fff", borderRadius:"3px 0 0 3px" }}/>}
              </button>
            );
          })}
        </nav>

        {/* Déconnexion */}
        <div style={{ padding:"12px 8px", borderTop:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
          <button style={{
            width:"100%", display:"flex", alignItems:"center", gap:12,
            padding: sidebarOpen ? "10px 12px":"10px",
            background:"transparent", border:"none", borderRadius:9, cursor:"pointer",
            color:"rgba(255,255,255,0.4)", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:500,
          }}>
            <LogOut size={18} style={{ flexShrink:0 }}/>
            {sidebarOpen && "Déconnexion"}
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Topbar */}
        <div style={{
          height:64, flexShrink:0,
          background:"#fff",
          borderBottom:"1px solid #E8EAF0",
          display:"flex", alignItems:"center",
          justifyContent:"space-between",
          padding:"0 28px",
          boxShadow:"0 1px 8px rgba(27,43,107,0.05)",
        }}>
          <div>
            <div style={{ fontSize:16, fontWeight:800, color:"#1A1A2E" }}>
              {NAV.find(n=>n.id===page)?.label || "Tableau de bord"}
            </div>
            <div style={{ fontSize:11, color:"#6B6E8A" }}>UATM GASA Formation · Cotonou</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ fontSize:12, color:"#6B6E8A", background:"#F4F6FB", padding:"6px 14px", borderRadius:8, fontWeight:600 }}>
              Mercredi 14 mai 2025
            </div>
            <button onClick={()=>setPage("notifications")} style={{ position:"relative", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:9, width:38, height:38, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bell size={17} color="#1B2B6B"/>
              {nonLus > 0 && <div style={{ position:"absolute", top:6, right:7, width:8, height:8, borderRadius:"50%", background:"#C8281E" }}/>}
            </button>
            <div style={{ display:"flex", alignItems:"center", gap:9, padding:"6px 14px 6px 8px", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:10 }}>
              <div style={{ width:30, height:30, borderRadius:8, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#1B2B6B" }}>JV</div>
              <div>
                <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E" }}>J.-B. Vodounou</div>
                <div style={{ fontSize:10, color:"#6B6E8A" }}>Surveillant</div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflow:"hidden" }}>
          {PAGES[page] || <PageDashboard/>}
        </div>
      </div>

      {/* ══ MODAL — Nouvelle séance ══ */}
      {modalSeance && (
        <div style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.55)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
          <div style={{ background:"#fff", borderRadius:18, width:600, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(10,15,40,0.25)" }}>
            <div style={{ padding:"24px 28px", borderBottom:"1px solid #E8EAF0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:18, fontWeight:800, color:"#1A1A2E" }}>Nouvelle séance</div>
                <div style={{ fontSize:12, color:"#6B6E8A", marginTop:2 }}>Planifier une séance dans l'emploi du temps</div>
              </div>
              <button onClick={()=>setModalSeance(false)} style={{ background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:8, width:34, height:34, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <X size={16} color="#6B6E8A"/>
              </button>
            </div>
            <div style={{ padding:"24px 28px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                { label:"Filière", key:"filiere", options:FILIERES },
                { label:"Niveau", key:"niveau", options:NIVEAUX },
                { label:"Option", key:"option", options:OPTIONS },
                { label:"Jour", key:"jour", options:JOURS },
                { label:"Créneau horaire", key:"creneau", options:CRENEAUX },
                { label:"Salle", key:"salle", options:SALLES.map(s=>s.nom) },
              ].map(f=>(
                <div key={f.key}>
                  <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>{f.label}</label>
                  <select style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA", color:"#1A1A2E" }}
                    value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}>
                    {f.options.map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div>
                <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>Matière</label>
                <input style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA", color:"#1A1A2E" }}
                  placeholder="Ex: Algorithmique" value={form.matiere} onChange={e=>setForm(p=>({...p,matiere:e.target.value}))}/>
              </div>
              <div>
                <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>Enseignant</label>
                <select style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA", color:"#1A1A2E" }}
                  value={form.enseignant} onChange={e=>setForm(p=>({...p,enseignant:e.target.value}))}>
                  <option value="">-- Sélectionner --</option>
                  {ENSEIGNANTS.map(e=><option key={e.id} value={e.nom}>{e.nom}</option>)}
                </select>
              </div>
              <div style={{ gridColumn:"1/-1" }}>
                <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:8, display:"block" }}>Type de séance</label>
                <div style={{ display:"flex", gap:10 }}>
                  {["CM","TD","TP"].map(t=>(
                    <button key={t} onClick={()=>setForm(p=>({...p,type:t}))} style={{
                      flex:1, padding:"10px", border:`2px solid ${form.type===t ? TYPE_COLOR[t].border : "#E8EAF0"}`,
                      borderRadius:9, background: form.type===t ? TYPE_COLOR[t].bg:"#fff",
                      color: form.type===t ? TYPE_COLOR[t].text:"#6B6E8A",
                      fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer",
                    }}>{t} · {t==="CM"?"Cours Magistral":t==="TD"?"Travaux Dirigés":"Travaux Pratiques"}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ padding:"16px 28px 24px", display:"flex", justifyContent:"flex-end", gap:10 }}>
              <button style={{ padding:"10px 22px", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", color:"#6B6E8A", fontFamily:"'Outfit',sans-serif" }} onClick={()=>setModalSeance(false)}>Annuler</button>
              <button style={{ padding:"10px 24px", background:"#1B2B6B", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif", display:"flex", alignItems:"center", gap:8 }} onClick={addSeance}>
                <Plus size={15}/> Placer la séance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ MODAL — Signalement ══ */}
      {modalSignal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.55)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
          <div style={{ background:"#fff", borderRadius:18, width:520, boxShadow:"0 32px 80px rgba(10,15,40,0.25)" }}>
            <div style={{ padding:"24px 28px", borderBottom:"1px solid #E8EAF0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:"#1A1A2E" }}>Nouveau signalement</div>
              <button onClick={()=>setModalSignal(false)} style={{ background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:8, width:34, height:34, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <X size={16} color="#6B6E8A"/>
              </button>
            </div>
            <div style={{ padding:"24px 28px", display:"flex", flexDirection:"column", gap:14 }}>
              {[
                { label:"Titre du signalement", key:"titre", type:"input", placeholder:"Ex: Climatisation en panne — Salle A1" },
              ].map(f=>(
                <div key={f.key}>
                  <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>{f.label}</label>
                  <input style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA" }}
                    placeholder={f.placeholder} value={formSignal[f.key]} onChange={e=>setFormSignal(p=>({...p,[f.key]:e.target.value}))}/>
                </div>
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div>
                  <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>Catégorie</label>
                  <select style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA" }}
                    value={formSignal.categorie} onChange={e=>setFormSignal(p=>({...p,categorie:e.target.value}))}>
                    {["Infrastructure","Équipement","Discipline","Administratif","Autre"].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>Urgence</label>
                  <select style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA" }}
                    value={formSignal.urgence} onChange={e=>setFormSignal(p=>({...p,urgence:e.target.value}))}>
                    {["Haute","Moyenne","Faible"].map(u=><option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" }}>Description détaillée</label>
                <textarea style={{ width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", background:"#FAFAFA", minHeight:90, resize:"vertical" }}
                  placeholder="Décrivez le problème en détail..." value={formSignal.description} onChange={e=>setFormSignal(p=>({...p,description:e.target.value}))}/>
              </div>
            </div>
            <div style={{ padding:"0 28px 24px", display:"flex", justifyContent:"flex-end", gap:10 }}>
              <button style={{ padding:"10px 22px", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", color:"#6B6E8A", fontFamily:"'Outfit',sans-serif" }} onClick={()=>setModalSignal(false)}>Annuler</button>
              <button style={{ padding:"10px 24px", background:"#C8281E", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif", display:"flex", alignItems:"center", gap:8 }} onClick={ajouterSignalement}>
                <Flag size={14}/> Soumettre le signalement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}