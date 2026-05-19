import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, BookOpen, Users, GraduationCap, CalendarDays,
  ClipboardList, CreditCard, BarChart3, FileText, Settings,
  Bell, LogOut, Menu, X, Plus, Search, Edit2, Trash2,
  ChevronRight, TrendingUp, TrendingDown, AlertCircle, CheckCircle2,
  Building2, DollarSign, UserCheck, ShieldCheck, Eye, Download,
  Printer, RefreshCw, Filter, ChevronDown, Star, Award,
  BookMarked, Layers, PieChart, ArrowUpRight, ArrowDownRight,
  Phone, Mail, MapPin, Hash, Lock, ToggleLeft, ToggleRight,
  XCircle, Save, Globe, Clock,
} from "lucide-react";

// ═══════════════════════════════════════════════
//  HOOK RESPONSIVE
// ═══════════════════════════════════════════════
const useBreakpoint = () => {
  const [bp, setBp] = useState("desktop");
  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setBp(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return bp;
};

// ═══════════════════════════════════════════════
//  DONNÉES BÉNINOISES RÉELLES
// ═══════════════════════════════════════════════
const FILIERES_DATA = [
  { id:1, nom:"Informatique de Gestion", code:"IG",  niveaux:["L1","L2","L3"], etudiants:187, enseignants:12, actif:true  },
  { id:2, nom:"Gestion des Entreprises",  code:"GE",  niveaux:["L1","L2","L3","M1"], etudiants:214, enseignants:14, actif:true  },
  { id:3, nom:"Comptabilité & Finance",   code:"CF",  niveaux:["L1","L2","L3"], etudiants:156, enseignants:10, actif:true  },
  { id:4, nom:"Marketing & Commerce",     code:"MC",  niveaux:["L1","L2"], etudiants:98,  enseignants:7,  actif:true  },
  { id:5, nom:"Secrétariat de Direction", code:"SD",  niveaux:["L1","L2"], etudiants:72,  enseignants:5,  actif:false },
  { id:6, nom:"Logistique & Transport",   code:"LT",  niveaux:["L1","L2","L3"], etudiants:63,  enseignants:6,  actif:true  },
];

const ETUDIANTS_DATA = [
  { id:1,  matricule:"UATM-2024-001", nom:"Dossou-Yovo Armelle",    filiere:"Informatique de Gestion", niveau:"L2", statut:"Actif",    frais:"Payé",      parent:"M. Dossou-Yovo Norbert",  tel:"+229 97 12 34 56" },
  { id:2,  matricule:"UATM-2024-002", nom:"Hounkpè Rodrigue",        filiere:"Informatique de Gestion", niveau:"L2", statut:"Actif",    frais:"Partiel",   parent:"Mme Hounkpè Clémentine",  tel:"+229 96 23 45 67" },
  { id:3,  matricule:"UATM-2024-003", nom:"Agbodjan Clarisse",       filiere:"Comptabilité & Finance",  niveau:"L1", statut:"Actif",    frais:"Payé",      parent:"M. Agbodjan Théodore",    tel:"+229 95 34 56 78" },
  { id:4,  matricule:"UATM-2024-004", nom:"Capo-Chichi Wilfried",    filiere:"Gestion des Entreprises", niveau:"L3", statut:"Actif",    frais:"Impayé",    parent:"Mme Capo-Chichi Rosalie", tel:"+229 97 45 67 89" },
  { id:5,  matricule:"UATM-2024-005", nom:"Zannou Fabiola",           filiere:"Marketing & Commerce",    niveau:"L1", statut:"Suspendu", frais:"Impayé",    parent:"M. Zannou Parfait",       tel:"+229 96 56 78 90" },
  { id:6,  matricule:"UATM-2024-006", nom:"Adjovi Prince",            filiere:"Informatique de Gestion", niveau:"L3", statut:"Actif",    frais:"Payé",      parent:"Mme Adjovi Félicité",     tel:"+229 95 67 89 01" },
  { id:7,  matricule:"UATM-2024-007", nom:"Gnonlonfoun Médard",       filiere:"Comptabilité & Finance",  niveau:"L2", statut:"Actif",    frais:"Partiel",   parent:"M. Gnonlonfoun Ernest",   tel:"+229 97 78 90 12" },
  { id:8,  matricule:"UATM-2024-008", nom:"Vodounou Rachelle",         filiere:"Logistique & Transport",  niveau:"L1", statut:"Actif",    frais:"Payé",      parent:"M. Vodounou Jean-Marie",  tel:"+229 96 89 01 23" },
  { id:9,  matricule:"UATM-2024-009", nom:"Sossou Bénédicte",          filiere:"Gestion des Entreprises", niveau:"L2", statut:"Actif",    frais:"Payé",      parent:"Mme Sossou Antoinette",   tel:"+229 95 90 12 34" },
  { id:10, matricule:"UATM-2024-010", nom:"Hounsou Éric",              filiere:"Informatique de Gestion", niveau:"L1", statut:"Actif",    frais:"Partiel",   parent:"M. Hounsou Valentin",     tel:"+229 97 01 23 45" },
];

const UTILISATEURS_DATA = [
  { id:1, nom:"Dr. Adjoví Rosine",          role:"Enseignant",   email:"r.adjovi@uatm-gasa.bj",     tel:"+229 96 12 34 56", filiere:"Informatique de Gestion", statut:"Actif",    dernierLogin:"14/05/2025" },
  { id:2, nom:"Prof. Koffi Anselme",        role:"Enseignant",   email:"a.koffi@uatm-gasa.bj",      tel:"+229 97 23 45 67", filiere:"Informatique de Gestion", statut:"Actif",    dernierLogin:"14/05/2025" },
  { id:3, nom:"Jean-Baptiste Vodounou",     role:"Surveillant",  email:"jb.vodounou@uatm-gasa.bj",  tel:"+229 95 34 56 78", filiere:"Toutes",                  statut:"Actif",    dernierLogin:"14/05/2025" },
  { id:4, nom:"Prof. Dossou-Yovo Marcel",   role:"Enseignant",   email:"m.dossou@uatm-gasa.bj",     tel:"+229 96 45 67 89", filiere:"Comptabilité & Finance",  statut:"Actif",    dernierLogin:"13/05/2025" },
  { id:5, nom:"Mme Agbodjan Félicité",      role:"Enseignant",   email:"f.agbodjan@uatm-gasa.bj",   tel:"+229 97 56 78 90", filiere:"Comptabilité & Finance",  statut:"Inactif",  dernierLogin:"08/05/2025" },
  { id:6, nom:"M. Hounkpè Théodore",        role:"Enseignant",   email:"t.hounkpe@uatm-gasa.bj",    tel:"+229 95 67 89 01", filiere:"Marketing & Commerce",    statut:"Actif",    dernierLogin:"12/05/2025" },
  { id:7, nom:"Mme Dossou Henriette",       role:"Surveillant",  email:"h.dossou@uatm-gasa.bj",     tel:"+229 96 78 90 12", filiere:"Toutes",                  statut:"Actif",    dernierLogin:"14/05/2025" },
  { id:8, nom:"Dr. Capo-Chichi Barnabé",    role:"Enseignant",   email:"b.capo@uatm-gasa.bj",       tel:"+229 97 89 01 23", filiere:"Informatique de Gestion", statut:"Actif",    dernierLogin:"11/05/2025" },
];

const FRAIS_DATA = [
  { id:1, type:"Frais de scolarité L1",  montant:180000, periode:"Annuel",      filiere:"Toutes",                  nbInscrits:190, totalRecu:29700000  },
  { id:2, type:"Frais de scolarité L2",  montant:195000, periode:"Annuel",      filiere:"Toutes",                  nbInscrits:175, totalRecu:28000000  },
  { id:3, type:"Frais de scolarité L3",  montant:210000, periode:"Annuel",      filiere:"Toutes",                  nbInscrits:140, totalRecu:24500000  },
  { id:4, type:"Frais d'inscription",    montant:25000,  periode:"Unique",      filiere:"Toutes",                  nbInscrits:790, totalRecu:17500000  },
  { id:5, type:"Frais de bibliothèque",  montant:15000,  periode:"Annuel",      filiere:"Toutes",                  nbInscrits:790, totalRecu:10200000  },
  { id:6, type:"Frais de laboratoire",   montant:30000,  periode:"Semestriel",  filiere:"Informatique de Gestion", nbInscrits:187, totalRecu:4800000   },
];

const TRANSACTIONS_DATA = [
  { id:1,  date:"14/05/2025", etudiant:"Dossou-Yovo Armelle",  type:"Scolarité L2",      montant:195000,  statut:"Reçu",    mode:"Mobile Money" },
  { id:2,  date:"14/05/2025", etudiant:"Hounkpè Rodrigue",      type:"Scolarité L2",      montant:100000,  statut:"Partiel", mode:"Espèces"       },
  { id:3,  date:"13/05/2025", etudiant:"Adjovi Prince",          type:"Scolarité L3",      montant:210000,  statut:"Reçu",    mode:"Virement"      },
  { id:4,  date:"13/05/2025", etudiant:"Vodounou Rachelle",       type:"Inscription",       montant:25000,   statut:"Reçu",    mode:"Mobile Money"  },
  { id:5,  date:"12/05/2025", etudiant:"Gnonlonfoun Médard",      type:"Bibliothèque",      montant:15000,   statut:"Reçu",    mode:"Espèces"       },
  { id:6,  date:"12/05/2025", etudiant:"Capo-Chichi Wilfried",   type:"Scolarité L3",      montant:0,       statut:"Impayé",  mode:"—"             },
  { id:7,  date:"11/05/2025", etudiant:"Sossou Bénédicte",        type:"Scolarité L2",      montant:195000,  statut:"Reçu",    mode:"Mobile Money"  },
  { id:8,  date:"11/05/2025", etudiant:"Hounsou Éric",            type:"Laboratoire",       montant:30000,   statut:"Reçu",    mode:"Espèces"       },
];

const MODELES_DOCS = [
  { id:1, nom:"Attestation de scolarité",     type:"Attestation", description:"Certifie qu'un étudiant est régulièrement inscrit à l'UATM GASA Formation" },
  { id:2, nom:"Certificat de présence",        type:"Certificat",  description:"Atteste la présence régulière d'un étudiant durant l'année académique" },
  { id:3, nom:"Relevé de notes",               type:"Relevé",      description:"Récapitulatif des notes obtenues par l'étudiant sur un semestre ou une année" },
  { id:4, nom:"Lettre de recommandation",      type:"Lettre",      description:"Lettre officielle de recommandation émise par l'administration" },
  { id:5, nom:"Bulletin de notes semestriel",  type:"Bulletin",    description:"Bulletin complet avec moyennes, rangs et appréciation par matière" },
  { id:6, nom:"Convocation examen",            type:"Convocation", description:"Convocation officielle aux épreuves d'examens avec numéro de place" },
];

const ACTIVITES = [
  { id:1, type:"user",    texte:"Nouvel utilisateur créé : Dr. Capo-Chichi Barnabé",   heure:"Il y a 5 min",  couleur:"#1B2B6B" },
  { id:2, type:"money",   texte:"Paiement reçu : 195 000 FCFA — Adjovi Prince",         heure:"Il y a 22 min", couleur:"#1A6B3C" },
  { id:3, type:"alert",   texte:"Frais impayés signalés : 3 étudiants en L3",           heure:"Il y a 1h",     couleur:"#C8281E" },
  { id:4, type:"doc",     texte:"Attestation générée pour Dossou-Yovo Armelle",          heure:"Il y a 2h",     couleur:"#7B4B1A" },
  { id:5, type:"user",    texte:"Compte désactivé : Mme Agbodjan Félicité",             heure:"Hier 17h30",    couleur:"#6B6E8A" },
];

// ═══════════════════════════════════════════════
//  COMPOSANTS UTILITAIRES
// ═══════════════════════════════════════════════
const STATUT_STYLES = {
  "Actif":      { bg:"#EEF8F2", text:"#1A6B3C" },
  "Inactif":    { bg:"#F0F0F5", text:"#6B6E8A" },
  "Suspendu":   { bg:"#FEF0EF", text:"#C8281E" },
  "Payé":       { bg:"#EEF8F2", text:"#1A6B3C" },
  "Partiel":    { bg:"#FBF4EE", text:"#7B4B1A" },
  "Impayé":     { bg:"#FEF0EF", text:"#C8281E" },
  "Reçu":       { bg:"#EEF8F2", text:"#1A6B3C" },
  "Enseignant": { bg:"#EEF0FA", text:"#1B2B6B" },
  "Surveillant":{ bg:"#FBF4EE", text:"#7B4B1A" },
};

const Badge = ({ label }) => {
  const s = STATUT_STYLES[label] || { bg:"#F0F0F5", text:"#6B6E8A" };
  return (
    <span style={{ padding:"3px 10px", borderRadius:100, fontSize:11, fontWeight:700, background:s.bg, color:s.text, whiteSpace:"nowrap" }}>
      {label}
    </span>
  );
};

const fCFA = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

// ═══════════════════════════════════════════════
//  MODAL GÉNÉRIQUE
// ═══════════════════════════════════════════════
const Modal = ({ open, onClose, title, subtitle, children, width = 560 }) => {
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.55)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:18, width:"100%", maxWidth:width, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(10,15,40,0.25)" }}>
        <div style={{ padding:"22px 26px", borderBottom:"1px solid #E8EAF0", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:"#fff", zIndex:1 }}>
          <div>
            <div style={{ fontSize:17, fontWeight:800, color:"#1A1A2E" }}>{title}</div>
            {subtitle && <div style={{ fontSize:12, color:"#6B6E8A", marginTop:2 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:8, width:34, height:34, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <X size={16} color="#6B6E8A"/>
          </button>
        </div>
        <div style={{ padding:"22px 26px" }}>{children}</div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════
//  MINI BAR CHART SVG
// ═══════════════════════════════════════════════
const MiniBarChart = ({ data, color = "#1B2B6B" }) => {
  const max = Math.max(...data.map(d => d.val));
  const W = 280, H = 80, pad = 4;
  const bw = (W - pad * (data.length - 1)) / data.length;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow:"visible" }}>
      {data.map((d, i) => {
        const h = (d.val / max) * (H - 20);
        const x = i * (bw + pad);
        return (
          <g key={i}>
            <rect x={x} y={H - h - 16} width={bw} height={h} rx={4} fill={color} opacity={i === data.length-1 ? 1 : 0.35}/>
            <text x={x + bw/2} y={H} textAnchor="middle" fontSize={9} fill="#6B6E8A">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

// Mini ligne SVG
const MiniLineChart = ({ data, color = "#1A6B3C" }) => {
  const max = Math.max(...data.map(d => d.val));
  const W = 280, H = 60;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - (d.val / max) * (H - 8) - 4;
    return `${x},${y}`;
  }).join(" ");
  const area = `M ${data.map((d, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - (d.val / max) * (H - 8) - 4;
    return `${x},${y}`;
  }).join(" L ")} L ${W},${H} L 0,${H} Z`;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill="url(#grad)"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round"/>
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * W;
        const y = H - (d.val / max) * (H - 8) - 4;
        return <circle key={i} cx={x} cy={y} r={3} fill={color}/>;
      })}
    </svg>
  );
};

// ═══════════════════════════════════════════════
//  COMPOSANT PRINCIPAL
// ═══════════════════════════════════════════════
export default function Admin() {
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";

  const [page, setPage]           = useState("dashboard");
  const [sidebarOpen, setSidebar] = useState(!isMobile);
  const [drawerOpen, setDrawer]   = useState(false);
  const [search, setSearch]       = useState("");
  const [notifs]                  = useState(3);

  // Modals
  const [modalUser, setModalUser]       = useState(false);
  const [modalEtudiant, setModalEtudiant] = useState(false);
  const [modalFiliere, setModalFiliere] = useState(false);
  const [editUser, setEditUser]         = useState(null);

  // Forms
  const [formUser, setFormUser] = useState({ nom:"", role:"Enseignant", email:"", tel:"", filiere:"Informatique de Gestion", statut:"Actif" });
  const [formEtudiant, setFormEtudiant] = useState({ nom:"", filiere:"Informatique de Gestion", niveau:"L1", parent:"", tel:"" });
  const [formFiliere, setFormFiliere]   = useState({ nom:"", code:"", niveaux:[], actif:true });

  const [utilisateurs, setUtilisateurs] = useState(UTILISATEURS_DATA);
  const [etudiants, setEtudiants]       = useState(ETUDIANTS_DATA);
  const [filieres, setFilieres]         = useState(FILIERES_DATA);

  // Ferme drawer sur changement de page mobile
  const goTo = (p) => { setPage(p); if (isMobile) setDrawer(false); };

  useEffect(() => {
    if (!isMobile) setDrawer(false);
  }, [isMobile]);

  // ── Styles dynamiques ──
  const cols = (n) => ({
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : isTablet ? `repeat(${Math.min(n,2)},1fr)` : `repeat(${n},1fr)`,
    gap: isMobile ? 12 : 16,
  });

  const S = {
    page:     { flex:1, overflowY:"auto", padding: isMobile ? "16px" : "28px 32px", background:"#F4F6FB" },
    card:     { background:"#fff", borderRadius:14, border:"1px solid #E8EAF0", boxShadow:"0 2px 12px rgba(27,43,107,0.06)", padding: isMobile ? "16px" : "22px" },
    th:       { padding: isMobile ? "10px 10px" : "11px 16px", fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1.2px", borderBottom:"1px solid #E8EAF0", textAlign:"left", whiteSpace:"nowrap" },
    td:       { padding: isMobile ? "10px 10px" : "13px 16px", fontSize:13, color:"#1A1A2E", borderBottom:"1px solid #F0F2F8", verticalAlign:"middle" },
    label:    { fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block" },
    input:    { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", color:"#1A1A2E", background:"#FAFAFA" },
    select:   { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF0", borderRadius:9, fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none", color:"#1A1A2E", background:"#FAFAFA", cursor:"pointer" },
    btnPrim:  { display:"inline-flex", alignItems:"center", gap:7, padding: isMobile ? "9px 16px" : "10px 20px", background:"#1B2B6B", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif" },
    btnRed:   { display:"inline-flex", alignItems:"center", gap:7, padding:"9px 16px", background:"#C8281E", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Outfit',sans-serif" },
    btnGhost: { display:"inline-flex", alignItems:"center", gap:7, padding:"9px 14px", background:"transparent", color:"#6B6E8A", border:"1px solid #E8EAF0", borderRadius:9, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" },
    h1:       { fontSize: isMobile ? 18 : 22, fontWeight:800, color:"#1A1A2E", fontFamily:"'DM Serif Display',serif" },
    sub:      { fontSize:13, color:"#6B6E8A", marginTop:3 },
  };

  const NAV = [
    { id:"dashboard",    label:"Tableau de bord",        icon:<LayoutDashboard size={18}/> },
    { id:"structure",    label:"Structure Académique",    icon:<Layers size={18}/> },
    { id:"utilisateurs", label:"Gestion Utilisateurs",   icon:<Users size={18}/> },
    { id:"etudiants",    label:"Gestion des Élèves",     icon:<GraduationCap size={18}/> },
    { id:"emploi",       label:"Emploi du temps",         icon:<CalendarDays size={18}/> },
    { id:"examens",      label:"Examens & Notes",         icon:<ClipboardList size={18}/> },
    { id:"frais",        label:"Gestion des Frais",       icon:<CreditCard size={18}/> },
    { id:"finances",     label:"Finances & Comptabilité", icon:<BarChart3 size={18}/> },
    { id:"documents",    label:"Modèles de Documents",    icon:<FileText size={18}/> },
    { id:"parametres",   label:"Paramètres",              icon:<Settings size={18}/> },
  ];

  // ══════════════════════════════════════════
  //  PAGES
  // ══════════════════════════════════════════

  // ── DASHBOARD ──
  const PageDashboard = () => {
    const kpis = [
      { label:"Total étudiants",    val:"790",        sub:"+24 ce mois",       icon:<GraduationCap size={22} color="#1B2B6B"/>, bg:"#EEF0FA", c:"#1B2B6B", trend:"up"   },
      { label:"Total enseignants",  val:"54",         sub:"8 filières actives", icon:<UserCheck size={22} color="#1A6B3C"/>,    bg:"#EEF8F2", c:"#1A6B3C", trend:"up"   },
      { label:"Taux de présence",   val:"83%",        sub:"-2% vs semaine dernière", icon:<CheckCircle2 size={22} color="#7B4B1A"/>, bg:"#FBF4EE", c:"#7B4B1A", trend:"down" },
      { label:"Revenus du mois",    val:"14 200 000", sub:"FCFA · mai 2025",   icon:<TrendingUp size={22} color="#C8281E"/>,   bg:"#FEF0EF", c:"#C8281E", trend:"up"   },
    ];
    const barData = FILIERES_DATA.filter(f=>f.actif).map(f=>({ label:f.code, val:f.etudiants }));
    const lineData = [
      { label:"Jan", val:620 }, { label:"Fév", val:645 }, { label:"Mar", val:680 },
      { label:"Avr", val:720 }, { label:"Mai", val:790 },
    ];
    return (
      <div style={S.page}>
        <div style={{ marginBottom:22 }}>
          <div style={S.h1}>Tableau de bord</div>
          <div style={S.sub}>Mercredi 14 mai 2025 · UATM GASA Formation, Cotonou</div>
        </div>

        {/* KPIs */}
        <div style={{ ...cols(4), marginBottom:20 }}>
          {kpis.map(k => (
            <div key={k.label} style={S.card}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <div style={{ width:42, height:42, borderRadius:11, background:k.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{k.icon}</div>
                <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, fontWeight:700, color: k.trend==="up"?"#1A6B3C":"#C8281E" }}>
                  {k.trend==="up" ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
                  {k.trend==="up"?"hausse":"baisse"}
                </span>
              </div>
              <div style={{ fontSize: isMobile ? 24 : 30, fontWeight:800, color:k.c, lineHeight:1 }}>{k.val}</div>
              <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E", marginTop:4 }}>{k.label}</div>
              <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Graphiques + Activités */}
        <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr" : "1fr 1fr 320px", gap:16, marginBottom:20 }}>
          {/* Bar chart */}
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E", marginBottom:4 }}>Étudiants par filière</div>
            <div style={{ fontSize:11, color:"#6B6E8A", marginBottom:16 }}>Effectifs inscrits · 2024–2025</div>
            <MiniBarChart data={barData} color="#1B2B6B"/>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:12 }}>
              {FILIERES_DATA.filter(f=>f.actif).map(f=>(
                <div key={f.id} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:"#1B2B6B", opacity: f.etudiants === Math.max(...FILIERES_DATA.map(x=>x.etudiants)) ? 1 : 0.35 }}/>
                  <span style={{ color:"#6B6E8A" }}>{f.code} : {f.etudiants}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Line chart */}
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E", marginBottom:4 }}>Évolution des inscriptions</div>
            <div style={{ fontSize:11, color:"#6B6E8A", marginBottom:16 }}>Janvier → Mai 2025</div>
            <MiniLineChart data={lineData} color="#1A6B3C"/>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
              {lineData.map(d=>(
                <div key={d.label} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E" }}>{d.val}</div>
                  <div style={{ fontSize:10, color:"#6B6E8A" }}>{d.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Activités */}
          {!isMobile && (
            <div style={S.card}>
              <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E", marginBottom:14 }}>Activités récentes</div>
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {ACTIVITES.map(a=>(
                  <div key={a.id} style={{ display:"flex", gap:10, paddingBottom:12, borderBottom:"1px solid #F0F2F8" }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:a.couleur, marginTop:5, flexShrink:0 }}/>
                    <div>
                      <div style={{ fontSize:12, color:"#1A1A2E", lineHeight:1.5 }}>{a.texte}</div>
                      <div style={{ fontSize:10, color:"#6B6E8A", marginTop:2 }}>{a.heure}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Frais rapides */}
        <div style={S.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E" }}>Paiements récents</div>
            <button style={S.btnGhost} onClick={()=>goTo("finances")}><Eye size={13}/> Voir tout</button>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ background:"#F8F9FD" }}>
                  <th style={S.th}>Date</th>
                  <th style={S.th}>Étudiant</th>
                  {!isMobile && <th style={S.th}>Type</th>}
                  <th style={S.th}>Montant</th>
                  <th style={S.th}>Statut</th>
                  {!isMobile && <th style={S.th}>Mode</th>}
                </tr>
              </thead>
              <tbody>
                {TRANSACTIONS_DATA.slice(0,5).map(t=>(
                  <tr key={t.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                    <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{t.date}</span></td>
                    <td style={S.td}><span style={{ fontWeight:600, fontSize:12 }}>{t.etudiant}</span></td>
                    {!isMobile && <td style={S.td}><span style={{ fontSize:12 }}>{t.type}</span></td>}
                    <td style={S.td}><span style={{ fontWeight:700, fontSize:12, color: t.statut==="Impayé"?"#C8281E":"#1A1A2E" }}>{t.statut==="Impayé"?"—":fCFA(t.montant)}</span></td>
                    <td style={S.td}><Badge label={t.statut}/></td>
                    {!isMobile && <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{t.mode}</span></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ── STRUCTURE ACADÉMIQUE ──
  const PageStructure = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:24 }}>
        <div>
          <div style={S.h1}>Structure Académique</div>
          <div style={S.sub}>{filieres.length} filières · {filieres.reduce((a,f)=>a+f.niveaux.length,0)} niveaux</div>
        </div>
        <button style={S.btnPrim} onClick={()=>setModalFiliere(true)}><Plus size={15}/> Nouvelle filière</button>
      </div>

      <div style={{ ...cols(isMobile?1:isTablet?2:3), marginBottom:20 }}>
        {filieres.map(f=>(
          <div key={f.id} style={{ ...S.card, borderTop:`3px solid ${f.actif?"#1B2B6B":"#E8EAF0"}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div style={{ width:42, height:42, borderRadius:11, background: f.actif?"#EEF0FA":"#F4F6FB", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <BookMarked size={20} color={f.actif?"#1B2B6B":"#6B6E8A"}/>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Badge label={f.actif?"Actif":"Inactif"}/>
                <button onClick={()=>setFilieres(prev=>prev.map(x=>x.id===f.id?{...x,actif:!x.actif}:x))} style={{ background:"none", border:"none", cursor:"pointer", display:"flex" }}>
                  {f.actif ? <ToggleRight size={20} color="#1A6B3C"/> : <ToggleLeft size={20} color="#6B6E8A"/>}
                </button>
              </div>
            </div>
            <div style={{ fontSize:15, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>{f.nom}</div>
            <div style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", letterSpacing:1, marginBottom:12 }}>Code : {f.code}</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14 }}>
              {f.niveaux.map(n=>(
                <span key={n} style={{ padding:"3px 10px", background:"#EEF0FA", color:"#1B2B6B", borderRadius:100, fontSize:11, fontWeight:700 }}>{n}</span>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, paddingTop:12, borderTop:"1px solid #F0F2F8" }}>
              <div>
                <div style={{ fontSize:20, fontWeight:800, color:"#1B2B6B" }}>{f.etudiants}</div>
                <div style={{ fontSize:10, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:1 }}>Étudiants</div>
              </div>
              <div>
                <div style={{ fontSize:20, fontWeight:800, color:"#1A6B3C" }}>{f.enseignants}</div>
                <div style={{ fontSize:10, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:1 }}>Enseignants</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── UTILISATEURS ──
  const PageUtilisateurs = () => {
    const filtered = utilisateurs.filter(u =>
      u.nom.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div style={S.page}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:24 }}>
          <div>
            <div style={S.h1}>Gestion des Utilisateurs</div>
            <div style={S.sub}>{utilisateurs.length} compte(s) · {utilisateurs.filter(u=>u.statut==="Actif").length} actifs</div>
          </div>
          <button style={S.btnPrim} onClick={()=>{ setEditUser(null); setFormUser({ nom:"", role:"Enseignant", email:"", tel:"", filiere:"Informatique de Gestion", statut:"Actif" }); setModalUser(true); }}>
            <Plus size={15}/> Nouvel utilisateur
          </button>
        </div>

        {/* Filtre */}
        <div style={{ ...S.card, padding:14, marginBottom:16, display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ position:"relative", flex:1, minWidth:200 }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
            <input style={{ ...S.input, paddingLeft:36 }} placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>

        {isMobile ? (
          // Vue carte mobile
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {filtered.map(u=>(
              <div key={u.id} style={S.card}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <div style={{ width:38, height:38, borderRadius:10, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:"#1B2B6B", flexShrink:0 }}>
                      {u.nom.split(" ").slice(-1)[0][0]}{u.nom.split(" ").slice(-2,-1)[0]?.[0]}
                    </div>
                    <div>
                      <div style={{ fontSize:13, fontWeight:700, color:"#1A1A2E" }}>{u.nom}</div>
                      <div style={{ fontSize:11, color:"#6B6E8A" }}>{u.email}</div>
                    </div>
                  </div>
                  <Badge label={u.statut}/>
                </div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
                  <Badge label={u.role}/>
                  <span style={{ fontSize:11, color:"#6B6E8A" }}>{u.filiere}</span>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <button style={S.btnGhost} onClick={()=>{ setEditUser(u); setFormUser({...u}); setModalUser(true); }}><Edit2 size={13}/> Modifier</button>
                  <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setUtilisateurs(p=>p.map(x=>x.id===u.id?{...x,statut:x.statut==="Actif"?"Inactif":"Actif"}:x))}>
                    {u.statut==="Actif"?"Désactiver":"Activer"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:600 }}>
                <thead>
                  <tr style={{ background:"#F8F9FD" }}>
                    <th style={S.th}>Utilisateur</th>
                    <th style={S.th}>Rôle</th>
                    {!isTablet && <th style={S.th}>Filière</th>}
                    <th style={S.th}>Contact</th>
                    <th style={S.th}>Statut</th>
                    <th style={S.th}>Dernier accès</th>
                    <th style={S.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(u=>(
                    <tr key={u.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                      <td style={S.td}>
                        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                          <div style={{ width:36, height:36, borderRadius:9, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#1B2B6B", flexShrink:0 }}>
                            {u.nom.split(" ").slice(-1)[0][0]}{u.nom.split(" ").find(w=>w.length>2)?.[0]}
                          </div>
                          <div>
                            <div style={{ fontSize:13, fontWeight:700, color:"#1A1A2E" }}>{u.nom}</div>
                            <div style={{ fontSize:11, color:"#6B6E8A" }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={S.td}><Badge label={u.role}/></td>
                      {!isTablet && <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{u.filiere}</span></td>}
                      <td style={S.td}><span style={{ fontSize:11, color:"#1B2B6B", fontWeight:600 }}>{u.tel}</span></td>
                      <td style={S.td}><Badge label={u.statut}/></td>
                      <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{u.dernierLogin}</span></td>
                      <td style={S.td}>
                        <div style={{ display:"flex", gap:6 }}>
                          <button style={S.btnGhost} onClick={()=>{ setEditUser(u); setFormUser({...u}); setModalUser(true); }}><Edit2 size={13}/></button>
                          <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setUtilisateurs(p=>p.map(x=>x.id===u.id?{...x,statut:x.statut==="Actif"?"Inactif":"Actif"}:x))}>
                            {u.statut==="Actif"?<ToggleLeft size={14}/>:<ToggleRight size={14}/>}
                          </button>
                          <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setUtilisateurs(p=>p.filter(x=>x.id!==u.id))}><Trash2 size={13}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── ÉTUDIANTS ──
  const PageEtudiants = () => {
    const filtered = etudiants.filter(e =>
      e.nom.toLowerCase().includes(search.toLowerCase()) ||
      e.matricule.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div style={S.page}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:24 }}>
          <div>
            <div style={S.h1}>Gestion des Élèves</div>
            <div style={S.sub}>{etudiants.length} étudiants inscrits · Année 2024–2025</div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            {!isMobile && <button style={S.btnGhost}><Download size={13}/> Exporter</button>}
            <button style={S.btnPrim} onClick={()=>setModalEtudiant(true)}><Plus size={15}/> Nouvel étudiant</button>
          </div>
        </div>

        {/* KPIs rapides */}
        <div style={{ ...cols(isMobile?2:4), marginBottom:16 }}>
          {[
            { label:"Actifs",  val:etudiants.filter(e=>e.statut==="Actif").length,    c:"#1A6B3C", bg:"#EEF8F2" },
            { label:"Suspendus",val:etudiants.filter(e=>e.statut==="Suspendu").length, c:"#C8281E", bg:"#FEF0EF" },
            { label:"Frais OK", val:etudiants.filter(e=>e.frais==="Payé").length,     c:"#1B2B6B", bg:"#EEF0FA" },
            { label:"Impayés",  val:etudiants.filter(e=>e.frais==="Impayé").length,   c:"#7B4B1A", bg:"#FBF4EE" },
          ].map(k=>(
            <div key={k.label} style={{ ...S.card, textAlign:"center", padding:14 }}>
              <div style={{ fontSize:26, fontWeight:800, color:k.c }}>{k.val}</div>
              <div style={{ fontSize:10, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:1, marginTop:3 }}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* Recherche */}
        <div style={{ ...S.card, padding:14, marginBottom:16 }}>
          <div style={{ position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
            <input style={{ ...S.input, paddingLeft:36 }} placeholder="Rechercher par nom ou matricule..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>

        {isMobile ? (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {filtered.map(et=>(
              <div key={et.id} style={S.card}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:"#1A1A2E" }}>{et.nom}</div>
                    <div style={{ fontSize:11, color:"#6B6E8A" }}>{et.matricule}</div>
                  </div>
                  <Badge label={et.statut}/>
                </div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:8 }}>
                  <span style={{ fontSize:11, color:"#6B6E8A" }}>{et.filiere}</span>
                  <span style={{ fontSize:11, fontWeight:700, color:"#1B2B6B" }}>{et.niveau}</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <Badge label={et.frais}/>
                  <span style={{ fontSize:11, color:"#6B6E8A" }}>{et.tel}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:700 }}>
                <thead>
                  <tr style={{ background:"#F8F9FD" }}>
                    <th style={S.th}>Matricule</th>
                    <th style={S.th}>Nom & Prénom</th>
                    <th style={S.th}>Filière</th>
                    <th style={S.th}>Niveau</th>
                    {!isTablet && <th style={S.th}>Parent</th>}
                    {!isTablet && <th style={S.th}>Téléphone</th>}
                    <th style={S.th}>Frais</th>
                    <th style={S.th}>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(et=>(
                    <tr key={et.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                      <td style={S.td}><span style={{ fontSize:11, fontWeight:700, color:"#1B2B6B", fontFamily:"monospace" }}>{et.matricule}</span></td>
                      <td style={S.td}><span style={{ fontWeight:700, fontSize:13 }}>{et.nom}</span></td>
                      <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{et.filiere}</span></td>
                      <td style={S.td}><span style={{ fontWeight:700, color:"#1B2B6B" }}>{et.niveau}</span></td>
                      {!isTablet && <td style={S.td}><span style={{ fontSize:12 }}>{et.parent}</span></td>}
                      {!isTablet && <td style={S.td}><span style={{ fontSize:11, color:"#1B2B6B", fontWeight:600 }}>{et.tel}</span></td>}
                      <td style={S.td}><Badge label={et.frais}/></td>
                      <td style={S.td}><Badge label={et.statut}/></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── FRAIS ──
  const PageFrais = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:24 }}>
        <div>
          <div style={S.h1}>Gestion des Frais</div>
          <div style={S.sub}>Barèmes et collecte · Année 2024–2025</div>
        </div>
      </div>

      {/* Résumé financier */}
      <div style={{ ...cols(isMobile?1:3), marginBottom:20 }}>
        {[
          { label:"Total attendu",  val: fCFA(FRAIS_DATA.reduce((a,f)=>a+f.montant*f.nbInscrits,0)), c:"#1B2B6B", bg:"#EEF0FA", icon:<TrendingUp size={20} color="#1B2B6B"/> },
          { label:"Total reçu",     val: fCFA(FRAIS_DATA.reduce((a,f)=>a+f.totalRecu,0)),            c:"#1A6B3C", bg:"#EEF8F2", icon:<CheckCircle2 size={20} color="#1A6B3C"/> },
          { label:"Reste à collecter",val: fCFA(FRAIS_DATA.reduce((a,f)=>a+(f.montant*f.nbInscrits-f.totalRecu),0)), c:"#C8281E", bg:"#FEF0EF", icon:<AlertCircle size={20} color="#C8281E"/> },
        ].map(k=>(
          <div key={k.label} style={S.card}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <div style={{ width:42, height:42, borderRadius:11, background:k.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{k.icon}</div>
              <div>
                <div style={{ fontSize: isMobile ? 14 : 18, fontWeight:800, color:k.c }}>{k.val}</div>
                <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2, fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>{k.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
            <thead>
              <tr style={{ background:"#F8F9FD" }}>
                <th style={S.th}>Type de frais</th>
                {!isMobile && <th style={S.th}>Filière</th>}
                <th style={S.th}>Montant</th>
                <th style={S.th}>Inscrits</th>
                {!isMobile && <th style={S.th}>Collecté</th>}
                <th style={S.th}>Taux</th>
              </tr>
            </thead>
            <tbody>
              {FRAIS_DATA.map(f=>{
                const taux = Math.round((f.totalRecu/(f.montant*f.nbInscrits))*100);
                return (
                  <tr key={f.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                    <td style={S.td}><span style={{ fontWeight:700, fontSize:13 }}>{f.type}</span><br/><span style={{ fontSize:10, color:"#6B6E8A" }}>{f.periode}</span></td>
                    {!isMobile && <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{f.filiere}</span></td>}
                    <td style={S.td}><span style={{ fontWeight:700, color:"#1B2B6B" }}>{fCFA(f.montant)}</span></td>
                    <td style={S.td}><span style={{ fontWeight:600 }}>{f.nbInscrits}</span></td>
                    {!isMobile && <td style={S.td}><span style={{ fontWeight:700, color:"#1A6B3C" }}>{fCFA(f.totalRecu)}</span></td>}
                    <td style={S.td}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ flex:1, minWidth:60, height:7, borderRadius:100, background:"#E8EAF0", overflow:"hidden" }}>
                          <div style={{ width:`${taux}%`, height:"100%", background: taux>=80?"#1A6B3C":taux>=50?"#7B4B1A":"#C8281E", borderRadius:100 }}/>
                        </div>
                        <span style={{ fontSize:11, fontWeight:700, color: taux>=80?"#1A6B3C":taux>=50?"#7B4B1A":"#C8281E", minWidth:30 }}>{taux}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ── FINANCES ──
  const PageFinances = () => (
    <div style={S.page}>
      <div style={{ marginBottom:24 }}>
        <div style={S.h1}>Finances & Comptabilité</div>
        <div style={S.sub}>Toutes les transactions · Mai 2025</div>
      </div>
      <div style={{ ...cols(isMobile?1:isTablet?2:4), marginBottom:20 }}>
        {[
          { label:"Recettes totales",  val:"114 700 000 FCFA", c:"#1A6B3C", bg:"#EEF8F2" },
          { label:"Dépenses du mois",  val:"8 200 000 FCFA",   c:"#C8281E", bg:"#FEF0EF" },
          { label:"Solde disponible",  val:"106 500 000 FCFA", c:"#1B2B6B", bg:"#EEF0FA" },
          { label:"Frais en attente",  val:"12 300 000 FCFA",  c:"#7B4B1A", bg:"#FBF4EE" },
        ].map(k=>(
          <div key={k.label} style={S.card}>
            <div style={{ fontSize: isMobile ? 15 : 18, fontWeight:800, color:k.c, marginBottom:4 }}>{k.val}</div>
            <div style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:1 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
        <div style={{ padding:"18px 22px", borderBottom:"1px solid #E8EAF0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#1A1A2E" }}>Historique des transactions</div>
          {!isMobile && <button style={S.btnGhost}><Download size={13}/> Exporter CSV</button>}
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
            <thead>
              <tr style={{ background:"#F8F9FD" }}>
                <th style={S.th}>Date</th>
                <th style={S.th}>Étudiant</th>
                {!isMobile && <th style={S.th}>Type</th>}
                <th style={S.th}>Montant</th>
                <th style={S.th}>Statut</th>
                {!isMobile && <th style={S.th}>Mode</th>}
              </tr>
            </thead>
            <tbody>
              {TRANSACTIONS_DATA.map(t=>(
                <tr key={t.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FD"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                  <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{t.date}</span></td>
                  <td style={S.td}><span style={{ fontWeight:600, fontSize:12 }}>{t.etudiant}</span></td>
                  {!isMobile && <td style={S.td}><span style={{ fontSize:12 }}>{t.type}</span></td>}
                  <td style={S.td}><span style={{ fontWeight:700, color: t.statut==="Impayé"?"#C8281E":"#1A6B3C" }}>{t.statut==="Impayé"?"—":fCFA(t.montant)}</span></td>
                  <td style={S.td}><Badge label={t.statut}/></td>
                  {!isMobile && <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{t.mode}</span></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ── DOCUMENTS ──
  const PageDocuments = () => (
    <div style={S.page}>
      <div style={{ marginBottom:24 }}>
        <div style={S.h1}>Modèles de Documents</div>
        <div style={S.sub}>Documents officiels UATM GASA Formation</div>
      </div>
      <div style={{ ...cols(isMobile?1:isTablet?2:3) }}>
        {MODELES_DOCS.map(doc=>(
          <div key={doc.id} style={S.card}>
            <div style={{ width:42, height:42, borderRadius:11, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
              <FileText size={20} color="#1B2B6B"/>
            </div>
            <div style={{ fontSize:14, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>{doc.nom}</div>
            <div style={{ display:"inline-block", padding:"2px 10px", background:"#EEF0FA", color:"#1B2B6B", borderRadius:100, fontSize:11, fontWeight:700, marginBottom:10 }}>{doc.type}</div>
            <p style={{ fontSize:12, color:"#6B6E8A", lineHeight:1.65, marginBottom:16 }}>{doc.description}</p>
            <div style={{ display:"flex", gap:8 }}>
              <button style={{ ...S.btnPrim, flex:1, justifyContent:"center" }}><Eye size={13}/> Aperçu</button>
              <button style={S.btnGhost}><Download size={13}/></button>
              <button style={S.btnGhost}><Printer size={13}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── PARAMÈTRES ──
  const PageParametres = () => (
    <div style={S.page}>
      <div style={{ marginBottom:24 }}>
        <div style={S.h1}>Paramètres de l'établissement</div>
        <div style={S.sub}>Configuration générale de la plateforme</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:16 }}>
        {/* Infos établissement */}
        <div style={S.card}>
          <div style={{ fontSize:15, fontWeight:700, color:"#1A1A2E", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
            <Building2 size={17} color="#1B2B6B"/> Informations de l'établissement
          </div>
          {[
            { label:"Nom officiel",   val:"UATM GASA Formation" },
            { label:"Abréviation",    val:"UATM GASA" },
            { label:"Adresse",        val:"Cotonou, République du Bénin" },
            { label:"Téléphone",      val:"+229 21 30 12 34" },
            { label:"Email officiel", val:"contact@uatm-gasa.bj" },
            { label:"Site web",       val:"www.uatm-gasa.bj" },
          ].map(f=>(
            <div key={f.label} style={{ marginBottom:14 }}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} defaultValue={f.val}/>
            </div>
          ))}
          <button style={S.btnPrim}><Save size={14}/> Enregistrer</button>
        </div>

        {/* Année académique */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={S.card}>
            <div style={{ fontSize:15, fontWeight:700, color:"#1A1A2E", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <CalendarDays size={17} color="#1B2B6B"/> Année académique
            </div>
            {[
              { label:"Année en cours", val:"2024–2025" },
              { label:"Début S1",       val:"2024-10-01" },
              { label:"Fin S1",         val:"2025-02-28" },
              { label:"Début S2",       val:"2025-03-10" },
              { label:"Fin S2",         val:"2025-07-31" },
            ].map(f=>(
              <div key={f.label} style={{ marginBottom:12 }}>
                <label style={S.label}>{f.label}</label>
                <input style={S.input} defaultValue={f.val}/>
              </div>
            ))}
            <button style={S.btnPrim}><Save size={14}/> Enregistrer</button>
          </div>

          <div style={S.card}>
            <div style={{ fontSize:15, fontWeight:700, color:"#1A1A2E", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <Lock size={17} color="#1B2B6B"/> Sécurité & Accès
            </div>
            {[
              { label:"Durée de session", val:"8 heures" },
              { label:"Tentatives de connexion max", val:"5" },
            ].map(f=>(
              <div key={f.label} style={{ marginBottom:12 }}>
                <label style={S.label}>{f.label}</label>
                <input style={S.input} defaultValue={f.val}/>
              </div>
            ))}
            <button style={S.btnPrim}><Save size={14}/> Enregistrer</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Pages simples
  const PageSimple = ({ titre, sous }) => (
    <div style={S.page}>
      <div style={S.h1}>{titre}</div>
      <div style={{ ...S.sub, marginBottom:24 }}>{sous}</div>
      <div style={{ ...S.card, textAlign:"center", padding:60 }}>
        <div style={{ fontSize:40, marginBottom:12 }}>🚧</div>
        <div style={{ fontSize:16, fontWeight:700, color:"#1A1A2E", marginBottom:8 }}>Page en construction</div>
        <div style={{ fontSize:13, color:"#6B6E8A" }}>Cette section sera connectée au backend lors de l'intégration API.</div>
      </div>
    </div>
  );

  const PAGES = {
    dashboard:    <PageDashboard/>,
    structure:    <PageStructure/>,
    utilisateurs: <PageUtilisateurs/>,
    etudiants:    <PageEtudiants/>,
    emploi:       <PageSimple titre="Emploi du temps" sous="Vue administrative globale de tous les plannings"/>,
    examens:      <PageSimple titre="Examens & Notes" sous="Sessions d'examens et résultats par filière"/>,
    frais:        <PageFrais/>,
    finances:     <PageFinances/>,
    documents:    <PageDocuments/>,
    parametres:   <PageParametres/>,
  };

  // ═══════════════════════════════════════════════
  //  SIDEBAR CONTENT (partagé entre fixe et drawer)
  // ═══════════════════════════════════════════════
  const SidebarContent = ({ collapsed }) => (
    <>
      <div style={{ padding:"0 14px", height:64, display:"flex", alignItems:"center", gap:10, borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
        <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <img src="/logo_uatm.png" alt="Logo" style={{ width:28, height:28, objectFit:"contain" }} onError={e=>{ e.target.style.display="none"; }}/>
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize:16, fontWeight:800, color:"#fff", letterSpacing:"-.3px" }}>e-GASA</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", letterSpacing:"1.5px", textTransform:"uppercase" }}>Admin · UATM</div>
          </div>
        )}
        {!isMobile && (
          <button onClick={()=>setSidebar(!sidebarOpen)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.08)", border:"none", borderRadius:7, width:28, height:28, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Menu size={14} color="rgba(255,255,255,0.6)"/>
          </button>
        )}
      </div>

      <div style={{ padding:"12px 10px 6px", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:9, padding:"10px 6px" }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#fff", flexShrink:0 }}>AD</div>
          {!collapsed && (
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>Prof. Gnonlonfoun A.</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>Administrateur</div>
            </div>
          )}
        </div>
      </div>

      <nav style={{ flex:1, overflowY:"auto", padding:"8px 6px" }}>
        {!collapsed && <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.28)", letterSpacing:"1.8px", textTransform:"uppercase", padding:"8px 8px 4px" }}>Menu principal</div>}
        {NAV.map(n => {
          const active = page === n.id;
          return (
            <button key={n.id} onClick={()=>goTo(n.id)} style={{
              width:"100%", display:"flex", alignItems:"center", gap:10,
              padding: collapsed ? "11px" : "10px 10px",
              justifyContent: collapsed ? "center" : "flex-start",
              marginBottom:2, background: active?"rgba(255,255,255,0.14)":"transparent",
              border:"none", borderRadius:9, cursor:"pointer",
              color: active?"#fff":"rgba(255,255,255,0.52)",
              fontFamily:"'Outfit',sans-serif", fontSize:13,
              fontWeight: active?700:500, textAlign:"left",
              transition:"all .15s", position:"relative",
            }}>
              <span style={{ flexShrink:0, color: active?"#fff":"rgba(255,255,255,0.45)" }}>{n.icon}</span>
              {!collapsed && <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{n.label}</span>}
              {active && !collapsed && <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", width:3, height:18, background:"#fff", borderRadius:"3px 0 0 3px" }}/>}
            </button>
          );
        })}
      </nav>

      <div style={{ padding:"10px 6px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
        <button style={{ width:"100%", display:"flex", alignItems:"center", gap:10, justifyContent: collapsed?"center":"flex-start", padding: collapsed?"11px":"10px", background:"transparent", border:"none", borderRadius:9, cursor:"pointer", color:"rgba(255,255,255,0.38)", fontFamily:"'Outfit',sans-serif", fontSize:13 }}>
          <LogOut size={17}/>
          {!collapsed && "Déconnexion"}
        </button>
      </div>
    </>
  );

  // ═══════════════════════════════════════════════
  //  RENDER PRINCIPAL
  // ═══════════════════════════════════════════════
  return (
    <div style={{ width:"100vw", height:"100vh", display:"flex", overflow:"hidden", fontFamily:"'Outfit',sans-serif", background:"#F4F6FB" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-thumb { background:#D0D3E8; border-radius:10px; }
        button { transition: opacity .15s, transform .15s; }
        button:hover { opacity:.88; }
      `}</style>

      {/* SIDEBAR desktop */}
      {!isMobile && (
        <aside style={{ width: sidebarOpen?240:64, flexShrink:0, height:"100vh", background:"#1B2B6B", display:"flex", flexDirection:"column", transition:"width .25s ease", overflow:"hidden", boxShadow:"2px 0 20px rgba(27,43,107,0.18)", zIndex:20 }}>
          <SidebarContent collapsed={!sidebarOpen}/>
        </aside>
      )}

      {/* DRAWER mobile */}
      {isMobile && drawerOpen && (
        <>
          <div onClick={()=>setDrawer(false)} style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.5)", zIndex:50, backdropFilter:"blur(2px)" }}/>
          <aside style={{ position:"fixed", top:0, left:0, width:260, height:"100vh", background:"#1B2B6B", display:"flex", flexDirection:"column", zIndex:60, boxShadow:"4px 0 24px rgba(27,43,107,0.3)" }}>
            <div style={{ position:"absolute", top:14, right:14 }}>
              <button onClick={()=>setDrawer(false)} style={{ background:"rgba(255,255,255,0.1)", border:"none", borderRadius:7, width:30, height:30, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <X size={16} color="#fff"/>
              </button>
            </div>
            <SidebarContent collapsed={false}/>
          </aside>
        </>
      )}

      {/* MAIN */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Topbar */}
        <div style={{ height:64, flexShrink:0, background:"#fff", borderBottom:"1px solid #E8EAF0", display:"flex", alignItems:"center", justifyContent:"space-between", padding: isMobile?"0 16px":"0 28px", boxShadow:"0 1px 8px rgba(27,43,107,0.05)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {isMobile && (
              <button onClick={()=>setDrawer(true)} style={{ background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:9, width:36, height:36, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Menu size={17} color="#1B2B6B"/>
              </button>
            )}
            <div>
              <div style={{ fontSize: isMobile?14:16, fontWeight:800, color:"#1A1A2E" }}>{NAV.find(n=>n.id===page)?.label}</div>
              {!isMobile && <div style={{ fontSize:11, color:"#6B6E8A" }}>UATM GASA Formation · Cotonou</div>}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {!isMobile && (
              <div style={{ fontSize:12, color:"#6B6E8A", background:"#F4F6FB", padding:"6px 14px", borderRadius:8, fontWeight:600 }}>
                14 mai 2025
              </div>
            )}
            <button style={{ position:"relative", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:9, width:38, height:38, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bell size={17} color="#1B2B6B"/>
              {notifs > 0 && <div style={{ position:"absolute", top:6, right:7, width:8, height:8, borderRadius:"50%", background:"#C8281E" }}/>}
            </button>
            {!isMobile && (
              <div style={{ display:"flex", alignItems:"center", gap:9, padding:"6px 14px 6px 8px", background:"#F4F6FB", border:"1px solid #E8EAF0", borderRadius:10 }}>
                <div style={{ width:30, height:30, borderRadius:8, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#1B2B6B" }}>AD</div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#1A1A2E" }}>Prof. Gnonlonfoun</div>
                  <div style={{ fontSize:10, color:"#6B6E8A" }}>Administrateur</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflow:"hidden" }}>
          {PAGES[page] || <PageDashboard/>}
        </div>
      </div>

      {/* ══ MODAL Utilisateur ══ */}
      <Modal open={modalUser} onClose={()=>setModalUser(false)} title={editUser?"Modifier l'utilisateur":"Nouvel utilisateur"} subtitle="Compte d'accès à la plateforme e-GASA">
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:14 }}>
          {[
            { label:"Nom complet",key:"nom", placeholder:"Ex: Dr. Koffi Anselme" },
            { label:"Email",     key:"email",placeholder:"prenom.nom@uatm-gasa.bj" },
            { label:"Téléphone", key:"tel",  placeholder:"+229 97 XX XX XX" },
          ].map(f=>(
            <div key={f.key} style={{ gridColumn: f.key==="nom"?"1/-1":"auto" }}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} placeholder={f.placeholder} value={formUser[f.key]} onChange={e=>setFormUser(p=>({...p,[f.key]:e.target.value}))}/>
            </div>
          ))}
          <div>
            <label style={S.label}>Rôle</label>
            <select style={S.select} value={formUser.role} onChange={e=>setFormUser(p=>({...p,role:e.target.value}))}>
              {["Enseignant","Surveillant","Administrateur"].map(r=><option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Statut</label>
            <select style={S.select} value={formUser.statut} onChange={e=>setFormUser(p=>({...p,statut:e.target.value}))}>
              {["Actif","Inactif"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ gridColumn:"1/-1" }}>
            <label style={S.label}>Filière assignée</label>
            <select style={S.select} value={formUser.filiere} onChange={e=>setFormUser(p=>({...p,filiere:e.target.value}))}>
              {["Toutes",...FILIERES_DATA.map(f=>f.nom)].map(f=><option key={f}>{f}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalUser(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formUser.nom || !formUser.email) return;
            if (editUser) {
              setUtilisateurs(p=>p.map(u=>u.id===editUser.id?{...u,...formUser}:u));
            } else {
              setUtilisateurs(p=>[...p,{...formUser, id:Date.now(), dernierLogin:"—"}]);
            }
            setModalUser(false);
          }}>
            <Save size={14}/> {editUser?"Modifier":"Créer le compte"}
          </button>
        </div>
      </Modal>

      {/* ══ MODAL Étudiant ══ */}
      <Modal open={modalEtudiant} onClose={()=>setModalEtudiant(false)} title="Nouvel étudiant" subtitle="Inscription à l'UATM GASA Formation">
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:14 }}>
          <div style={{ gridColumn:"1/-1" }}>
            <label style={S.label}>Nom & Prénom</label>
            <input style={S.input} placeholder="Ex: Dossou-Yovo Armelle" value={formEtudiant.nom} onChange={e=>setFormEtudiant(p=>({...p,nom:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Filière</label>
            <select style={S.select} value={formEtudiant.filiere} onChange={e=>setFormEtudiant(p=>({...p,filiere:e.target.value}))}>
              {FILIERES_DATA.map(f=><option key={f.id}>{f.nom}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Niveau</label>
            <select style={S.select} value={formEtudiant.niveau} onChange={e=>setFormEtudiant(p=>({...p,niveau:e.target.value}))}>
              {["L1","L2","L3","M1","M2"].map(n=><option key={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Nom du parent / tuteur</label>
            <input style={S.input} placeholder="Ex: M. Dossou-Yovo Norbert" value={formEtudiant.parent} onChange={e=>setFormEtudiant(p=>({...p,parent:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Téléphone parent</label>
            <input style={S.input} placeholder="+229 97 XX XX XX" value={formEtudiant.tel} onChange={e=>setFormEtudiant(p=>({...p,tel:e.target.value}))}/>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalEtudiant(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formEtudiant.nom) return;
            const id = Date.now();
            setEtudiants(p=>[...p,{ ...formEtudiant, id, matricule:`UATM-2025-${String(id).slice(-3)}`, statut:"Actif", frais:"Impayé" }]);
            setModalEtudiant(false);
            setFormEtudiant({ nom:"", filiere:"Informatique de Gestion", niveau:"L1", parent:"", tel:"" });
          }}>
            <Plus size={14}/> Inscrire l'étudiant
          </button>
        </div>
      </Modal>

      {/* ══ MODAL Filière ══ */}
      <Modal open={modalFiliere} onClose={()=>setModalFiliere(false)} title="Nouvelle filière" subtitle="Ajouter une filière à la structure académique">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={S.label}>Nom de la filière</label>
            <input style={S.input} placeholder="Ex: Génie Logiciel" value={formFiliere.nom} onChange={e=>setFormFiliere(p=>({...p,nom:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Code</label>
            <input style={S.input} placeholder="Ex: GL" value={formFiliere.code} onChange={e=>setFormFiliere(p=>({...p,code:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Niveaux disponibles</label>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {["L1","L2","L3","M1","M2"].map(n=>(
                <button key={n} onClick={()=>setFormFiliere(p=>({ ...p, niveaux: p.niveaux.includes(n) ? p.niveaux.filter(x=>x!==n) : [...p.niveaux,n] }))} style={{ padding:"7px 16px", borderRadius:100, border:`2px solid ${formFiliere.niveaux.includes(n)?"#1B2B6B":"#E8EAF0"}`, background: formFiliere.niveaux.includes(n)?"#EEF0FA":"#fff", color: formFiliere.niveaux.includes(n)?"#1B2B6B":"#6B6E8A", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalFiliere(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formFiliere.nom || !formFiliere.code) return;
            setFilieres(p=>[...p,{ ...formFiliere, id:Date.now(), etudiants:0, enseignants:0 }]);
            setModalFiliere(false);
            setFormFiliere({ nom:"", code:"", niveaux:[], actif:true });
          }}>
            <Plus size={14}/> Créer la filière
          </button>
        </div>
      </Modal>
    </div>
  );
}