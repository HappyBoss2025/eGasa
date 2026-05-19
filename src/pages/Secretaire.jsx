import { useState, useEffect } from "react";
import {
    LayoutDashboard,
    UserPlus,
    FileText,
    Mail,
    Archive,
    Bell,
    LogOut,
    Menu,
    X,
    Plus,
    Search,
    Edit2,
    Trash2,
    Download,
    Printer,
    Eye,
    Save,
    CheckCircle2,
    Users,
    BookOpen,
    Send,
    Inbox,
    FolderOpen,
    Check,
    Building2,
    ArrowUpRight,
    CalendarDays,
    User,
} from "lucide-react";

// ═══════════════════════════════════════
//  HOOK RESPONSIVE
// ═══════════════════════════════════════
const useBreakpoint = () => {
  const [bp, setBp] = useState("desktop");
  useEffect(() => {
    const fn = () => {
      const w = window.innerWidth;
      setBp(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    };
    fn();
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return bp;
};

// ═══════════════════════════════════════
//  DONNÉES BÉNINOISES
// ═══════════════════════════════════════
const FILIERES = [
  "Informatique de Gestion",
  "Gestion des Entreprises",
  "Comptabilité & Finance",
  "Marketing & Commerce",
  "Secrétariat de Direction",
  "Logistique & Transport",
];

const INSCRIPTIONS = [
  { id:1,  matricule:"UATM-2025-001", nom:"Ahouandjinou Rosalie",    filiere:"Informatique de Gestion",  niveau:"L1", dossier:"Complet",    frais:"Payé",    date:"02/10/2024", tel:"+229 97 11 22 33", parent:"M. Ahouandjinou Rémi"     },
  { id:2,  matricule:"UATM-2025-002", nom:"Bossou Théodore",          filiere:"Gestion des Entreprises",  niveau:"L2", dossier:"Incomplet",  frais:"Partiel", date:"03/10/2024", tel:"+229 96 22 33 44", parent:"Mme Bossou Clémentine"     },
  { id:3,  matricule:"UATM-2025-003", nom:"Dèdèwanou Christelle",     filiere:"Comptabilité & Finance",   niveau:"L1", dossier:"Complet",    frais:"Payé",    date:"03/10/2024", tel:"+229 95 33 44 55", parent:"M. Dèdèwanou Norbert"      },
  { id:4,  matricule:"UATM-2025-004", nom:"Fassinou Wilfrid",          filiere:"Marketing & Commerce",     niveau:"L1", dossier:"En attente", frais:"Impayé",  date:"04/10/2024", tel:"+229 97 44 55 66", parent:"Mme Fassinou Antoinette"   },
  { id:5,  matricule:"UATM-2025-005", nom:"Gbaguidi Séraphine",        filiere:"Informatique de Gestion",  niveau:"L3", dossier:"Complet",    frais:"Payé",    date:"05/10/2024", tel:"+229 96 55 66 77", parent:"M. Gbaguidi Ernest"        },
  { id:6,  matricule:"UATM-2025-006", nom:"Houssou Barnabé",           filiere:"Logistique & Transport",   niveau:"L2", dossier:"Incomplet",  frais:"Partiel", date:"06/10/2024", tel:"+229 95 66 77 88", parent:"Mme Houssou Félicité"      },
  { id:7,  matricule:"UATM-2025-007", nom:"Kpèdékpo Ariane",           filiere:"Secrétariat de Direction", niveau:"L1", dossier:"Complet",    frais:"Payé",    date:"07/10/2024", tel:"+229 97 77 88 99", parent:"M. Kpèdékpo Valentin"      },
  { id:8,  matricule:"UATM-2025-008", nom:"Lègba Fortuné",             filiere:"Gestion des Entreprises",  niveau:"L1", dossier:"Complet",    frais:"Payé",    date:"08/10/2024", tel:"+229 96 88 99 00", parent:"Mme Lègba Géraldine"       },
  { id:9,  matricule:"UATM-2025-009", nom:"Mensah Adélaïde",           filiere:"Comptabilité & Finance",   niveau:"L2", dossier:"En attente", frais:"Impayé",  date:"09/10/2024", tel:"+229 95 99 00 11", parent:"M. Mensah Parfait"         },
  { id:10, matricule:"UATM-2025-010", nom:"Noudéhou Jocelyn",          filiere:"Informatique de Gestion",  niveau:"L2", dossier:"Complet",    frais:"Payé",    date:"10/10/2024", tel:"+229 97 00 11 22", parent:"Mme Noudéhou Victorine"    },
];

const DOCUMENTS_EMIS = [
  { id:1,  type:"Attestation de scolarité",  etudiant:"Ahouandjinou Rosalie",  matricule:"UATM-2025-001", date:"14/05/2025", statut:"Délivré",   ref:"ATT-2025-001" },
  { id:2,  type:"Relevé de notes S1",         etudiant:"Gbaguidi Séraphine",    matricule:"UATM-2025-005", date:"13/05/2025", statut:"Délivré",   ref:"RN-2025-005"  },
  { id:3,  type:"Certificat de présence",     etudiant:"Noudéhou Jocelyn",       matricule:"UATM-2025-010", date:"12/05/2025", statut:"En cours",  ref:"CP-2025-010"  },
  { id:4,  type:"Convocation examen",         etudiant:"Dèdèwanou Christelle",   matricule:"UATM-2025-003", date:"11/05/2025", statut:"Délivré",   ref:"CE-2025-003"  },
  { id:5,  type:"Lettre de recommandation",   etudiant:"Kpèdékpo Ariane",        matricule:"UATM-2025-007", date:"10/05/2025", statut:"En cours",  ref:"LR-2025-007"  },
  { id:6,  type:"Bulletin de notes S2",       etudiant:"Lègba Fortuné",          matricule:"UATM-2025-008", date:"09/05/2025", statut:"Délivré",   ref:"BN-2025-008"  },
];

const COURRIERS = [
  { id:1,  sens:"entrant",  expediteur:"Ministère de l'Enseignement Supérieur", objet:"Circulaire sur les examens nationaux 2025",       date:"14/05/2025", ref:"MIN-2025-047", statut:"Lu",      priorite:"Haute"   },
  { id:2,  sens:"entrant",  expediteur:"DGES — Direction Générale",              objet:"Note de service — mise à jour des curricula",      date:"13/05/2025", ref:"DGES-2025-021",statut:"Non lu",  priorite:"Haute"   },
  { id:3,  sens:"sortant",  expediteur:"UATM GASA Formation",                   objet:"Demande d'accréditation filière Génie Logiciel",   date:"12/05/2025", ref:"UATM-OUT-031", statut:"Envoyé",  priorite:"Normale" },
  { id:4,  sens:"entrant",  expediteur:"Banque BOA Bénin",                       objet:"Relevé de compte institutionnel — avril 2025",      date:"10/05/2025", ref:"BOA-2025-112", statut:"Lu",      priorite:"Normale" },
  { id:5,  sens:"sortant",  expediteur:"UATM GASA Formation",                   objet:"Réponse à la demande de partenariat — SYFAC",     date:"09/05/2025", ref:"UATM-OUT-030", statut:"Envoyé",  priorite:"Normale" },
  { id:6,  sens:"entrant",  expediteur:"Mairie de Cotonou",                      objet:"Autorisation d'occupation — extension bâtiment C", date:"07/05/2025", ref:"MAIRIE-025-88", statut:"Non lu", priorite:"Haute"   },
];

const RENDEZ_VOUS = [
  { id:1,  titre:"Réunion pédagogique — Filière Informatique", heure:"08h00–10h00", lieu:"Salle de conférence A", participants:["Prof. Koffi Anselme","Dr. Adjoví Rosine","Dr. Capo-Chichi"], statut:"Confirmé", jour:"Lundi 13 mai"    },
  { id:2,  titre:"Entretien inscription — M. Fassinou Wilfrid", heure:"10h30–11h00", lieu:"Bureau secrétariat",   participants:["Mme Fassinou Antoinette"], statut:"En attente", jour:"Lundi 13 mai"    },
  { id:3,  titre:"Comité directeur mensuel",                     heure:"14h00–16h00", lieu:"Salle de réunion B",   participants:["Direction","Doyens de filière"], statut:"Confirmé",  jour:"Mercredi 14 mai" },
  { id:4,  titre:"Remise des bulletins S1",                       heure:"09h00–12h00", lieu:"Amphithéâtre",         participants:["Tous les enseignants","Étudiants L1-L3"], statut:"Confirmé", jour:"Vendredi 16 mai" },
  { id:5,  titre:"Réunion parents d'élèves — L1 Info",           heure:"15h00–17h00", lieu:"Salle A2",             participants:["Parents L1 Informatique","M. Vodounou Jean-Baptiste"], statut:"En attente", jour:"Samedi 17 mai"   },
];

const ARCHIVES = [
  { id:1,  annee:"2023–2024", type:"Dossiers étudiants",    nb:743, taille:"2.4 GB", statut:"Archivé" },
  { id:2,  annee:"2023–2024", type:"Procès-verbaux examens",nb:48,  taille:"320 MB", statut:"Archivé" },
  { id:3,  annee:"2023–2024", type:"Courriers officiels",   nb:187, taille:"450 MB", statut:"Archivé" },
  { id:4,  annee:"2022–2023", type:"Dossiers étudiants",    nb:698, taille:"2.1 GB", statut:"Archivé" },
  { id:5,  annee:"2022–2023", type:"Procès-verbaux examens",nb:44,  taille:"290 MB", statut:"Archivé" },
];

const TYPES_DOCS = [
  "Attestation de scolarité",
  "Relevé de notes",
  "Certificat de présence",
  "Convocation examen",
  "Lettre de recommandation",
  "Bulletin de notes",
  "Certificat de réussite",
];

// ═══════════════════════════════════════
//  UTILITAIRES
// ═══════════════════════════════════════
const BADGE_STYLES = {
  "Complet":     { bg:"#E8F5EF", text:"#1A6B3C" },
  "Incomplet":   { bg:"#FBF4EE", text:"#7B4B1A" },
  "En attente":  { bg:"#EEF0FA", text:"#1B2B6B" },
  "Payé":        { bg:"#E8F5EF", text:"#1A6B3C" },
  "Partiel":     { bg:"#FBF4EE", text:"#7B4B1A" },
  "Impayé":      { bg:"#FDECEA", text:"#C8281E" },
  "Délivré":     { bg:"#E8F5EF", text:"#1A6B3C" },
  "En cours":    { bg:"#EEF0FA", text:"#1B2B6B" },
  "Confirmé":    { bg:"#E8F5EF", text:"#1A6B3C" },
  "Lu":          { bg:"#F4F6FB", text:"#6B6E8A" },
  "Non lu":      { bg:"#FDECEA", text:"#C8281E" },
  "Envoyé":      { bg:"#E8F5EF", text:"#1A6B3C" },
  "Archivé":     { bg:"#F4F6FB", text:"#6B6E8A" },
  "Haute":       { bg:"#FDECEA", text:"#C8281E" },
  "Normale":     { bg:"#F4F6FB", text:"#6B6E8A" },
};

const Badge = ({ label }) => {
  const s = BADGE_STYLES[label] || { bg:"#F4F6FB", text:"#6B6E8A" };
  return (
    <span style={{ padding:"3px 10px", borderRadius:100, fontSize:11, fontWeight:600, background:s.bg, color:s.text, whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" }}>
      {label}
    </span>
  );
};

// Modal
const Modal = ({ open, onClose, title, subtitle, children, width=540 }) => {
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.5)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:16, width:"100%", maxWidth:width, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(10,15,40,0.22)" }}>
        <div style={{ padding:"20px 24px", borderBottom:"1px solid #EEF0F8", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:"#fff", zIndex:1 }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>{title}</div>
            {subtitle && <div style={{ fontSize:12, color:"#6B6E8A", marginTop:1 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ background:"#F4F6FB", border:"none", borderRadius:8, width:32, height:32, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <X size={15} color="#6B6E8A"/>
          </button>
        </div>
        <div style={{ padding:"20px 24px" }}>{children}</div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════
//  COMPOSANT PRINCIPAL
// ═══════════════════════════════════════
export default function Secretaire() {
  const bp        = useBreakpoint();
  const isMobile  = bp === "mobile";
  const isTablet  = bp === "tablet";

  const [page, setPage]           = useState("dashboard");
  const [drawerOpen, setDrawer]   = useState(false);
  const [sidebarOpen, setSidebar] = useState(true);
  const [search, setSearch]       = useState("");

  const [inscriptions, setInscriptions] = useState(INSCRIPTIONS);
  const [documents, setDocuments]       = useState(DOCUMENTS_EMIS);
  const [courriers, setCourriers]       = useState(COURRIERS);
  const [rdvs, setRdvs]                 = useState(RENDEZ_VOUS);

  // Modals
  const [modalInscription, setModalInscription] = useState(false);
  const [modalDocument, setModalDocument]       = useState(false);
  const [modalCourrier, setModalCourrier]       = useState(false);
  const [modalRdv, setModalRdv]                 = useState(false);

  // Forms
  const emptyInscription = { nom:"", filiere:FILIERES[0], niveau:"L1", parent:"", tel:"", dossier:"En attente", frais:"Impayé" };
  const [formIns, setFormIns] = useState(emptyInscription);
  const [formDoc, setFormDoc] = useState({ etudiant:"", matricule:"", type:TYPES_DOCS[0] });
  const [formCourrier, setFormCourrier] = useState({ sens:"entrant", expediteur:"", objet:"", priorite:"Normale" });
  const [formRdv, setFormRdv] = useState({ titre:"", heure:"", lieu:"", jour:"", participants:"" });

  const nonLus = courriers.filter(c => c.statut === "Non lu").length;
  const rdvsAujourdhui = rdvs.filter(r => r.jour.includes("14 mai")).length;

  const goTo = (p) => { setPage(p); if (isMobile) setDrawer(false); };

  // ── Styles ──
  const S = {
    label:   { fontSize:11, fontWeight:600, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:6, display:"block", fontFamily:"'Poppins',sans-serif" },
    input:   { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF4", borderRadius:9, fontSize:13, fontFamily:"'Poppins',sans-serif", outline:"none", color:"#12111A", background:"#FAFBFF" },
    select:  { width:"100%", padding:"10px 14px", border:"1px solid #E8EAF4", borderRadius:9, fontSize:13, fontFamily:"'Poppins',sans-serif", outline:"none", color:"#12111A", background:"#FAFBFF", cursor:"pointer" },
    th:      { padding:"11px 16px", fontSize:11, fontWeight:600, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"0.9px", borderBottom:"1px solid #EEF0F8", textAlign:"left", whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" },
    td:      { padding:"13px 16px", fontSize:13, color:"#12111A", borderBottom:"1px solid #F4F6FB", verticalAlign:"middle", fontFamily:"'Poppins',sans-serif" },
    card:    { background:"#fff", borderRadius:14, border:"1px solid #EEF0F8", boxShadow:"0 1px 12px rgba(27,43,107,0.05)", padding:"22px" },
    cardSm:  { background:"#fff", borderRadius:12, border:"1px solid #EEF0F8", boxShadow:"0 1px 8px rgba(27,43,107,0.04)", padding:"16px" },
    btnPrim: { display:"inline-flex", alignItems:"center", gap:7, padding:"10px 20px", background:"#1B2B6B", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif", transition:"all .18s" },
    btnRed:  { display:"inline-flex", alignItems:"center", gap:7, padding:"10px 18px", background:"#C8281E", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif" },
    btnGhost:{ display:"inline-flex", alignItems:"center", gap:7, padding:"9px 14px", background:"transparent", color:"#6B6E8A", border:"1px solid #E8EAF4", borderRadius:9, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif" },
    h1:      { fontSize: isMobile ? 18 : 21, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" },
    sub:     { fontSize:12, color:"#6B6E8A", marginTop:3, fontFamily:"'Poppins',sans-serif" },
    page:    { flex:1, overflowY:"auto", padding: isMobile ? "16px" : "26px 30px", background:"#F4F6FB", height:"100%" },
  };

  const cols = (n) => ({
    display:"grid",
    gridTemplateColumns: isMobile ? "1fr" : isTablet ? `repeat(${Math.min(n,2)},1fr)` : `repeat(${n},1fr)`,
    gap: isMobile ? 12 : 16,
  });

  const NAV = [
    { id:"dashboard",    label:"Tableau de bord",       icon:<LayoutDashboard size={18}/> },
    { id:"inscriptions", label:"Inscriptions",           icon:<UserPlus size={18}/> },
    { id:"documents",    label:"Documents officiels",    icon:<FileText size={18}/> },
    { id:"courrier",     label:"Courrier",               icon:<Mail size={18}/>, badge: nonLus },
    { id:"agenda",       label:"Agenda & Rendez-vous",   icon:<CalendarDays size={18}/> },
    { id:"archives",     label:"Archives",               icon:<Archive size={18}/> },
  ];

  // ══════════════════════════════════════
  //  PAGES
  // ══════════════════════════════════════

  // ── DASHBOARD ──
  const PageDashboard = () => {
    const kpis = [
      { label:"Inscriptions",       val: inscriptions.length,                                     sub:"Total inscrits",           icon:<UserPlus size={20} color="#1B2B6B"/>,   bg:"#EEF0FA", c:"#1B2B6B" },
      { label:"Dossiers complets",  val: inscriptions.filter(i=>i.dossier==="Complet").length,   sub:"Dossiers validés",         icon:<CheckCircle2 size={20} color="#1A6B3C"/>,bg:"#E8F5EF", c:"#1A6B3C" },
      { label:"Documents émis",     val: documents.filter(d=>d.statut==="Délivré").length,       sub:"Cette semaine",            icon:<FileText size={20} color="#7B4B1A"/>,    bg:"#FBF4EE", c:"#7B4B1A" },
      { label:"Courriers non lus",  val: nonLus,                                                  sub:"À traiter en priorité",    icon:<Mail size={20} color="#C8281E"/>,         bg:"#FDECEA", c:"#C8281E" },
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
                <ArrowUpRight size={16} color={k.c}/>
              </div>
              <div style={{ fontSize: isMobile?26:32, fontWeight:700, color:k.c, lineHeight:1, fontFamily:"'Poppins',sans-serif" }}>{k.val}</div>
              <div style={{ fontSize:12, fontWeight:600, color:"#12111A", marginTop:5, fontFamily:"'Poppins',sans-serif" }}>{k.label}</div>
              <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr" : "1fr 1fr 300px", gap:16 }}>
          {/* Dossiers incomplets */}
          <div style={S.card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontSize:14, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>Dossiers à compléter</div>
              <button style={S.btnGhost} onClick={()=>goTo("inscriptions")}><Eye size={13}/> Voir tout</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {inscriptions.filter(i=>i.dossier!=="Complet").map(i=>(
                <div key={i.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 13px", background:"#F8F9FE", borderRadius:10, border:"1px solid #EEF0F8" }}>
                  <div style={{ width:34, height:34, borderRadius:9, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <User size={16} color="#1B2B6B"/>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:"#12111A", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" }}>{i.nom}</div>
                    <div style={{ fontSize:11, color:"#6B6E8A" }}>{i.filiere.split(" ")[0]} · {i.niveau}</div>
                  </div>
                  <Badge label={i.dossier}/>
                </div>
              ))}
            </div>
          </div>

          {/* Rendez-vous du jour */}
          <div style={S.card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontSize:14, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>Agenda aujourd'hui</div>
              <span style={{ fontSize:11, fontWeight:600, color:"#1B2B6B", background:"#EEF0FA", padding:"3px 10px", borderRadius:100 }}>{rdvsAujourdhui} événement(s)</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {rdvs.filter(r=>r.jour.includes("14 mai")).map(r=>(
                <div key={r.id} style={{ padding:"12px 14px", background:"#F8F9FE", borderRadius:10, border:"1px solid #EEF0F8", borderLeft:"3px solid #1B2B6B" }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#1B2B6B", marginBottom:3, fontFamily:"'Poppins',sans-serif" }}>{r.heure}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:"#12111A", marginBottom:4, fontFamily:"'Poppins',sans-serif" }}>{r.titre}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#6B6E8A" }}>
                    <Building2 size={11}/> {r.lieu}
                  </div>
                </div>
              ))}
              {rdvs.filter(r=>r.jour.includes("14 mai")).length === 0 && (
                <div style={{ textAlign:"center", padding:"20px", color:"#6B6E8A", fontSize:13 }}>Aucun rendez-vous aujourd'hui</div>
              )}
            </div>
          </div>

          {/* Derniers courriers */}
          {!isMobile && (
            <div style={S.card}>
              <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:16, fontFamily:"'Poppins',sans-serif" }}>Courriers récents</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {courriers.slice(0,4).map(c=>(
                  <div key={c.id} style={{ display:"flex", gap:10, paddingBottom:10, borderBottom:"1px solid #F4F6FB" }}>
                    <div style={{ width:32, height:32, borderRadius:8, background: c.sens==="entrant"?"#EEF0FA":"#E8F5EF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      {c.sens==="entrant" ? <Inbox size={14} color="#1B2B6B"/> : <Send size={14} color="#1A6B3C"/>}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:600, color:"#12111A", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" }}>{c.objet}</div>
                      <div style={{ fontSize:10, color:"#6B6E8A", marginTop:1 }}>{c.date} · {c.ref}</div>
                    </div>
                    {c.statut === "Non lu" && <div style={{ width:7, height:7, borderRadius:"50%", background:"#C8281E", marginTop:4, flexShrink:0 }}/>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ── INSCRIPTIONS ──
  const PageInscriptions = () => {
    const filtered = inscriptions.filter(i =>
      i.nom.toLowerCase().includes(search.toLowerCase()) ||
      i.matricule.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div style={S.page}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
          <div>
            <div style={S.h1}>Inscriptions</div>
            <div style={S.sub}>{inscriptions.length} étudiants inscrits · Année 2024–2025</div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            {!isMobile && <button style={S.btnGhost}><Download size={13}/> Exporter</button>}
            <button style={S.btnPrim} onClick={()=>{ setFormIns(emptyInscription); setModalInscription(true); }}>
              <Plus size={15}/> Nouvelle inscription
            </button>
          </div>
        </div>

        {/* Stats rapides */}
        <div style={{ ...cols(isMobile?2:4), marginBottom:16 }}>
          {[
            { label:"Complets",   val:inscriptions.filter(i=>i.dossier==="Complet").length,   c:"#1A6B3C", bg:"#E8F5EF" },
            { label:"Incomplets", val:inscriptions.filter(i=>i.dossier==="Incomplet").length, c:"#7B4B1A", bg:"#FBF4EE" },
            { label:"En attente", val:inscriptions.filter(i=>i.dossier==="En attente").length,c:"#1B2B6B", bg:"#EEF0FA" },
            { label:"Frais payés",val:inscriptions.filter(i=>i.frais==="Payé").length,        c:"#1A6B3C", bg:"#E8F5EF" },
          ].map(k=>(
            <div key={k.label} style={{ ...S.cardSm, textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:700, color:k.c, fontFamily:"'Poppins',sans-serif" }}>{k.val}</div>
              <div style={{ fontSize:10, fontWeight:600, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"0.8px", marginTop:3 }}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* Recherche */}
        <div style={{ ...S.cardSm, marginBottom:14, padding:12 }}>
          <div style={{ position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
            <input style={{ ...S.input, paddingLeft:36 }} placeholder="Rechercher par nom ou matricule..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>

        {isMobile ? (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {filtered.map(i=>(
              <div key={i.id} style={S.card}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>{i.nom}</div>
                    <div style={{ fontSize:11, color:"#6B6E8A", fontFamily:"monospace" }}>{i.matricule}</div>
                  </div>
                  <Badge label={i.dossier}/>
                </div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:8 }}>
                  <span style={{ fontSize:11, color:"#6B6E8A" }}>{i.filiere.split(" ").slice(0,2).join(" ")}</span>
                  <span style={{ fontSize:11, fontWeight:700, color:"#1B2B6B" }}>· {i.niveau}</span>
                  <Badge label={i.frais}/>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <button style={S.btnGhost} onClick={()=>{ setFormIns({...i}); setModalInscription(true); }}><Edit2 size={13}/></button>
                  <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setInscriptions(p=>p.filter(x=>x.id!==i.id))}><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:700 }}>
                <thead>
                  <tr style={{ background:"#F8F9FE" }}>
                    <th style={S.th}>Matricule</th>
                    <th style={S.th}>Nom & Prénom</th>
                    <th style={S.th}>Filière</th>
                    <th style={S.th}>Niveau</th>
                    {!isTablet && <th style={S.th}>Parent / Tuteur</th>}
                    {!isTablet && <th style={S.th}>Téléphone</th>}
                    <th style={S.th}>Dossier</th>
                    <th style={S.th}>Frais</th>
                    <th style={S.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(i=>(
                    <tr key={i.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FE"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                      <td style={S.td}><span style={{ fontSize:11, fontFamily:"monospace", fontWeight:600, color:"#1B2B6B" }}>{i.matricule}</span></td>
                      <td style={S.td}><span style={{ fontWeight:600, fontSize:13 }}>{i.nom}</span></td>
                      <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{i.filiere}</span></td>
                      <td style={S.td}><span style={{ fontWeight:700, color:"#1B2B6B", fontSize:12 }}>{i.niveau}</span></td>
                      {!isTablet && <td style={S.td}><span style={{ fontSize:12 }}>{i.parent}</span></td>}
                      {!isTablet && <td style={S.td}><span style={{ fontSize:11, color:"#1B2B6B", fontWeight:600 }}>{i.tel}</span></td>}
                      <td style={S.td}><Badge label={i.dossier}/></td>
                      <td style={S.td}><Badge label={i.frais}/></td>
                      <td style={S.td}>
                        <div style={{ display:"flex", gap:6 }}>
                          <button style={S.btnGhost} onClick={()=>{ setFormIns({...i}); setModalInscription(true); }}><Edit2 size={13}/></button>
                          <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setInscriptions(p=>p.filter(x=>x.id!==i.id))}><Trash2 size={13}/></button>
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

  // ── DOCUMENTS ──
  const PageDocuments = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
        <div>
          <div style={S.h1}>Documents officiels</div>
          <div style={S.sub}>{documents.length} document(s) émis · Semaine en cours</div>
        </div>
        <button style={S.btnPrim} onClick={()=>setModalDocument(true)}><Plus size={15}/> Générer un document</button>
      </div>

      {/* Types de documents */}
      <div style={{ ...cols(isMobile?1:isTablet?2:4), marginBottom:20 }}>
        {[
          { label:"Attestation de scolarité", icon:<FileText size={18} color="#1B2B6B"/>, bg:"#EEF0FA", c:"#1B2B6B" },
          { label:"Relevé de notes",           icon:<BookOpen size={18} color="#1A6B3C"/>, bg:"#E8F5EF", c:"#1A6B3C" },
          { label:"Certificat de présence",    icon:<CheckCircle2 size={18} color="#7B4B1A"/>,bg:"#FBF4EE",c:"#7B4B1A"},
          { label:"Convocation examen",        icon:<Bell size={18} color="#C8281E"/>,       bg:"#FDECEA", c:"#C8281E" },
        ].map(d=>(
          <button key={d.label} onClick={()=>{ setFormDoc(p=>({...p, type:d.label})); setModalDocument(true); }} style={{ ...S.card, cursor:"pointer", display:"flex", alignItems:"center", gap:12, padding:"16px", border:"1px solid #EEF0F8", textAlign:"left" }}>
            <div style={{ width:38, height:38, borderRadius:10, background:d.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{d.icon}</div>
            <div style={{ fontSize:12, fontWeight:600, color:d.c, fontFamily:"'Poppins',sans-serif" }}>{d.label}</div>
          </button>
        ))}
      </div>

      {/* Historique */}
      <div style={S.card}>
        <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:16, fontFamily:"'Poppins',sans-serif" }}>Historique des documents émis</div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
            <thead>
              <tr style={{ background:"#F8F9FE" }}>
                <th style={S.th}>Référence</th>
                <th style={S.th}>Type</th>
                <th style={S.th}>Étudiant</th>
                {!isMobile && <th style={S.th}>Matricule</th>}
                <th style={S.th}>Date</th>
                <th style={S.th}>Statut</th>
                <th style={S.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map(d=>(
                <tr key={d.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FE"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                  <td style={S.td}><span style={{ fontSize:11, fontFamily:"monospace", fontWeight:600, color:"#1B2B6B" }}>{d.ref}</span></td>
                  <td style={S.td}><span style={{ fontSize:12, fontWeight:600 }}>{d.type}</span></td>
                  <td style={S.td}><span style={{ fontSize:13, fontWeight:600 }}>{d.etudiant}</span></td>
                  {!isMobile && <td style={S.td}><span style={{ fontSize:11, fontFamily:"monospace", color:"#6B6E8A" }}>{d.matricule}</span></td>}
                  <td style={S.td}><span style={{ fontSize:12, color:"#6B6E8A" }}>{d.date}</span></td>
                  <td style={S.td}><Badge label={d.statut}/></td>
                  <td style={S.td}>
                    <div style={{ display:"flex", gap:6 }}>
                      <button style={S.btnGhost}><Eye size={13}/></button>
                      <button style={S.btnGhost}><Printer size={13}/></button>
                      <button style={S.btnGhost}><Download size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ── COURRIER ──
  const PageCourrier = () => {
    const [onglet, setOnglet] = useState("entrant");
    const filtered = courriers.filter(c => c.sens === onglet);
    return (
      <div style={S.page}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
          <div>
            <div style={S.h1}>Courrier</div>
            <div style={S.sub}>{nonLus} message(s) non lu(s) · {courriers.length} total</div>
          </div>
          <button style={S.btnPrim} onClick={()=>setModalCourrier(true)}><Plus size={15}/> Nouveau courrier</button>
        </div>

        {/* Onglets */}
        <div style={{ display:"flex", gap:4, marginBottom:16, background:"#EEF0F8", padding:4, borderRadius:10, width:"fit-content" }}>
          {[{ id:"entrant", label:"Entrant", icon:<Inbox size={14}/> }, { id:"sortant", label:"Sortant", icon:<Send size={14}/> }].map(o=>(
            <button key={o.id} onClick={()=>setOnglet(o.id)} style={{ display:"flex", alignItems:"center", gap:7, padding:"8px 18px", background: onglet===o.id?"#fff":"transparent", border:"none", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:600, color: onglet===o.id?"#1B2B6B":"#6B6E8A", fontFamily:"'Poppins',sans-serif", boxShadow: onglet===o.id?"0 1px 6px rgba(27,43,107,0.1)":"none" }}>
              {o.icon} {o.label}
              {o.id==="entrant" && nonLus>0 && <span style={{ background:"#C8281E", color:"#fff", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:100 }}>{nonLus}</span>}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {filtered.map(c=>(
            <div key={c.id} style={{ ...S.card, padding:"16px 20px", borderLeft:`3px solid ${c.statut==="Non lu"?"#C8281E":c.sens==="entrant"?"#1B2B6B":"#1A6B3C"}`, opacity: c.statut==="Lu"||c.statut==="Envoyé" ? 0.8 : 1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:8 }}>
                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6 }}>
                    <span style={{ fontSize:10, fontFamily:"monospace", fontWeight:700, color:"#6B6E8A" }}>{c.ref}</span>
                    <Badge label={c.priorite}/>
                    <Badge label={c.statut}/>
                  </div>
                  <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:4, fontFamily:"'Poppins',sans-serif" }}>{c.objet}</div>
                  <div style={{ fontSize:12, color:"#6B6E8A", display:"flex", alignItems:"center", gap:6 }}>
                    {c.sens==="entrant" ? <Inbox size={12}/> : <Send size={12}/>}
                    {c.expediteur} · {c.date}
                  </div>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  {c.statut==="Non lu" && (
                    <button style={S.btnGhost} onClick={()=>setCourriers(p=>p.map(x=>x.id===c.id?{...x,statut:"Lu"}:x))}>
                      <CheckCircle2 size={13}/> Marquer lu
                    </button>
                  )}
                  <button style={S.btnGhost}><Eye size={13}/></button>
                  <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setCourriers(p=>p.filter(x=>x.id!==c.id))}><Trash2 size={13}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── AGENDA ──
  const PageAgenda = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
        <div>
          <div style={S.h1}>Agenda & Rendez-vous</div>
          <div style={S.sub}>{rdvs.length} événement(s) · Semaine du 12 au 17 mai 2025</div>
        </div>
        <button style={S.btnPrim} onClick={()=>setModalRdv(true)}><Plus size={15}/> Nouveau rendez-vous</button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {["Lundi 13 mai","Mercredi 14 mai","Vendredi 16 mai","Samedi 17 mai"].map(jour=>{
          const jevs = rdvs.filter(r=>r.jour===jour);
          return (
            <div key={jour}>
              <div style={{ fontSize:12, fontWeight:700, color:"#1B2B6B", textTransform:"uppercase", letterSpacing:"1px", marginBottom:8, fontFamily:"'Poppins',sans-serif", display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ height:1, flex:1, background:"#EEF0F8" }}/> {jour} <div style={{ height:1, flex:1, background:"#EEF0F8" }}/>
              </div>
              {jevs.length === 0 ? (
                <div style={{ ...S.card, textAlign:"center", padding:"16px", color:"#6B6E8A", fontSize:12 }}>Aucun événement</div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {jevs.map(r=>(
                    <div key={r.id} style={{ ...S.card, padding:"16px 20px", borderLeft:"3px solid #1B2B6B" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:8 }}>
                        <div>
                          <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6 }}>
                            <span style={{ fontSize:13, fontWeight:700, color:"#1B2B6B", fontFamily:"'Poppins',sans-serif" }}>{r.heure}</span>
                            <Badge label={r.statut}/>
                          </div>
                          <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:6, fontFamily:"'Poppins',sans-serif" }}>{r.titre}</div>
                          <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                            <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#6B6E8A" }}><Building2 size={12}/> {r.lieu}</div>
                            <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#6B6E8A" }}><Users size={12}/> {r.participants.length} participant(s)</div>
                          </div>
                        </div>
                        <div style={{ display:"flex", gap:8 }}>
                          {r.statut==="En attente" && (
                            <button style={S.btnGhost} onClick={()=>setRdvs(p=>p.map(x=>x.id===r.id?{...x,statut:"Confirmé"}:x))}>
                              <Check size={13}/> Confirmer
                            </button>
                          )}
                          <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={()=>setRdvs(p=>p.filter(x=>x.id!==r.id))}>
                            <Trash2 size={13}/>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  // ── ARCHIVES ──
  const PageArchives = () => (
    <div style={S.page}>
      <div style={{ marginBottom:22 }}>
        <div style={S.h1}>Archives</div>
        <div style={S.sub}>Dossiers et documents archivés par année académique</div>
      </div>
      <div style={{ ...S.card, marginBottom:16, padding:14 }}>
        <div style={{ position:"relative" }}>
          <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
          <input style={{ ...S.input, paddingLeft:36 }} placeholder="Rechercher dans les archives..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {ARCHIVES.filter(a => a.type.toLowerCase().includes(search.toLowerCase()) || a.annee.includes(search)).map(a=>(
          <div key={a.id} style={{ ...S.card, padding:"16px 20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
              <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <FolderOpen size={20} color="#1B2B6B"/>
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>{a.type}</div>
                  <div style={{ fontSize:12, color:"#6B6E8A", marginTop:2 }}>Année {a.annee} · {a.nb} fichier(s) · {a.taille}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Badge label={a.statut}/>
                <button style={S.btnGhost}><Eye size={13}/> Consulter</button>
                <button style={S.btnGhost}><Download size={13}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PAGES = {
    dashboard:    <PageDashboard/>,
    inscriptions: <PageInscriptions/>,
    documents:    <PageDocuments/>,
    courrier:     <PageCourrier/>,
    agenda:       <PageAgenda/>,
    archives:     <PageArchives/>,
  };

  // ═══════════════════════════════════════
  //  SIDEBAR CONTENT
  // ═══════════════════════════════════════
  const SidebarContent = ({ collapsed }) => (
    <>
      {/* Logo */}
      <div style={{ padding:"0 14px", height:64, display:"flex", alignItems:"center", gap:10, borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
        <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <img src="/logo_uatm.png" alt="Logo" style={{ width:28, height:28, objectFit:"contain" }} onError={e=>e.target.style.display="none"}/>
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#fff", letterSpacing:"-.2px", fontFamily:"'Poppins',sans-serif" }}>e-GASA</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", letterSpacing:"1.5px", textTransform:"uppercase", fontFamily:"'Poppins',sans-serif" }}>Secrétariat · UATM</div>
          </div>
        )}
        {!isMobile && (
          <button onClick={()=>setSidebar(!sidebarOpen)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.08)", border:"none", borderRadius:7, width:28, height:28, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Menu size={14} color="rgba(255,255,255,0.6)"/>
          </button>
        )}
      </div>

      {/* Profil */}
      <div style={{ padding:"12px 10px", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 6px" }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12, color:"#fff", flexShrink:0, fontFamily:"'Poppins',sans-serif" }}>MS</div>
          {!collapsed && (
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff", fontFamily:"'Poppins',sans-serif" }}>Mme Sossou Joëlle</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", fontFamily:"'Poppins',sans-serif" }}>Secrétaire principale</div>
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, overflowY:"auto", padding:"8px 6px" }}>
        {!collapsed && <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.28)", letterSpacing:"1.8px", textTransform:"uppercase", padding:"8px 8px 4px", fontFamily:"'Poppins',sans-serif" }}>Navigation</div>}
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
              fontFamily:"'Poppins',sans-serif", fontSize:13,
              fontWeight: active ? 600 : 400, textAlign:"left",
              transition:"all .15s", position:"relative",
            }}>
              <span style={{ flexShrink:0, color: active?"#fff":"rgba(255,255,255,0.45)" }}>{n.icon}</span>
              {!collapsed && <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{n.label}</span>}
              {n.badge > 0 && (
                <span style={{ background:"#C8281E", color:"#fff", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:100, flexShrink:0 }}>{n.badge}</span>
              )}
              {active && !collapsed && <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", width:3, height:18, background:"#fff", borderRadius:"3px 0 0 3px" }}/>}
            </button>
          );
        })}
      </nav>

      {/* Déco */}
      <div style={{ padding:"10px 6px", borderTop:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
        <button style={{ width:"100%", display:"flex", alignItems:"center", gap:10, justifyContent: collapsed?"center":"flex-start", padding: collapsed?"11px":"10px", background:"transparent", border:"none", borderRadius:9, cursor:"pointer", color:"rgba(255,255,255,0.38)", fontFamily:"'Poppins',sans-serif", fontSize:13 }}>
          <LogOut size={17}/>
          {!collapsed && "Déconnexion"}
        </button>
      </div>
    </>
  );

  // ═══════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════
  return (
    <div style={{ width:"100vw", height:"100vh", display:"flex", overflow:"hidden", fontFamily:"'Poppins',sans-serif", background:"#F4F6FB" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#D0D3E8; border-radius:10px; }
        button { transition:opacity .15s, transform .15s; }
        button:hover { opacity:.88; }
      `}</style>

      {/* SIDEBAR desktop — position fixed dans son container flex */}
      {!isMobile && (
        <aside style={{
          width: sidebarOpen ? 240 : 64,
          minWidth: sidebarOpen ? 240 : 64,
          height:"100vh",
          background:"#1B2B6B",
          display:"flex",
          flexDirection:"column",
          transition:"width .25s ease, min-width .25s ease",
          overflow:"hidden",
          boxShadow:"2px 0 20px rgba(27,43,107,0.15)",
          zIndex:20,
          flexShrink:0,
          // Sidebar fixe via position sticky dans le flex
          position:"sticky",
          top:0,
          alignSelf:"flex-start",
        }}>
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

      {/* MAIN — flex column, overflow hidden, laisse le contenu scroller */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>
        {/* Topbar */}
        <div style={{ height:64, flexShrink:0, background:"#fff", borderBottom:"1px solid #EEF0F8", display:"flex", alignItems:"center", justifyContent:"space-between", padding: isMobile?"0 14px":"0 26px", boxShadow:"0 1px 8px rgba(27,43,107,0.05)", zIndex:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {isMobile && (
              <button onClick={()=>setDrawer(true)} style={{ background:"#F4F6FB", border:"1px solid #EEF0F8", borderRadius:9, width:36, height:36, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Menu size={17} color="#1B2B6B"/>
              </button>
            )}
            <div>
              <div style={{ fontSize: isMobile?14:16, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>
                {NAV.find(n=>n.id===page)?.label}
              </div>
              {!isMobile && <div style={{ fontSize:11, color:"#6B6E8A", fontFamily:"'Poppins',sans-serif" }}>UATM GASA Formation · Cotonou</div>}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {!isMobile && (
              <div style={{ fontSize:12, color:"#6B6E8A", background:"#F4F6FB", padding:"6px 14px", borderRadius:8, fontWeight:600, fontFamily:"'Poppins',sans-serif" }}>
                14 mai 2025
              </div>
            )}
            <button style={{ position:"relative", background:"#F4F6FB", border:"1px solid #EEF0F8", borderRadius:9, width:38, height:38, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bell size={17} color="#1B2B6B"/>
              {nonLus > 0 && <div style={{ position:"absolute", top:6, right:7, width:8, height:8, borderRadius:"50%", background:"#C8281E" }}/>}
            </button>
            {!isMobile && (
              <div style={{ display:"flex", alignItems:"center", gap:9, padding:"6px 14px 6px 8px", background:"#F4F6FB", border:"1px solid #EEF0F8", borderRadius:10 }}>
                <div style={{ width:30, height:30, borderRadius:8, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#1B2B6B", fontFamily:"'Poppins',sans-serif" }}>JS</div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>Mme Sossou J.</div>
                  <div style={{ fontSize:10, color:"#6B6E8A", fontFamily:"'Poppins',sans-serif" }}>Secrétaire</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contenu scrollable */}
        <div style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          {PAGES[page] || <PageDashboard/>}
        </div>
      </div>

      {/* ══ MODAL Inscription ══ */}
      <Modal open={modalInscription} onClose={()=>setModalInscription(false)} title="Nouvelle inscription" subtitle="Enregistrer un étudiant à l'UATM GASA Formation">
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:14 }}>
          <div style={{ gridColumn:"1/-1" }}>
            <label style={S.label}>Nom & Prénom</label>
            <input style={S.input} placeholder="Ex: Ahouandjinou Rosalie" value={formIns.nom} onChange={e=>setFormIns(p=>({...p,nom:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Filière</label>
            <select style={S.select} value={formIns.filiere} onChange={e=>setFormIns(p=>({...p,filiere:e.target.value}))}>
              {FILIERES.map(f=><option key={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Niveau</label>
            <select style={S.select} value={formIns.niveau} onChange={e=>setFormIns(p=>({...p,niveau:e.target.value}))}>
              {["L1","L2","L3","M1","M2"].map(n=><option key={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Nom du parent / tuteur</label>
            <input style={S.input} placeholder="Ex: M. Ahouandjinou Rémi" value={formIns.parent} onChange={e=>setFormIns(p=>({...p,parent:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Téléphone</label>
            <input style={S.input} placeholder="+229 97 XX XX XX" value={formIns.tel} onChange={e=>setFormIns(p=>({...p,tel:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>État du dossier</label>
            <select style={S.select} value={formIns.dossier} onChange={e=>setFormIns(p=>({...p,dossier:e.target.value}))}>
              {["Complet","Incomplet","En attente"].map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Frais de scolarité</label>
            <select style={S.select} value={formIns.frais} onChange={e=>setFormIns(p=>({...p,frais:e.target.value}))}>
              {["Payé","Partiel","Impayé"].map(f=><option key={f}>{f}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalInscription(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formIns.nom) return;
            const id = Date.now();
            setInscriptions(p=>[...p,{ ...formIns, id, matricule:`UATM-2025-${String(p.length+1).padStart(3,"0")}`, date:new Date().toLocaleDateString("fr-FR") }]);
            setModalInscription(false);
          }}>
            <Save size={14}/> Enregistrer
          </button>
        </div>
      </Modal>

      {/* ══ MODAL Document ══ */}
      <Modal open={modalDocument} onClose={()=>setModalDocument(false)} title="Générer un document officiel" subtitle="Document signé et tamponné par l'administration">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={S.label}>Type de document</label>
            <select style={S.select} value={formDoc.type} onChange={e=>setFormDoc(p=>({...p,type:e.target.value}))}>
              {TYPES_DOCS.map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Étudiant concerné</label>
            <select style={S.select} value={formDoc.etudiant} onChange={e=>{ const ins=inscriptions.find(i=>i.nom===e.target.value); setFormDoc(p=>({...p,etudiant:e.target.value,matricule:ins?.matricule||""})); }}>
              <option value="">-- Sélectionner --</option>
              {inscriptions.map(i=><option key={i.id} value={i.nom}>{i.nom} — {i.matricule}</option>)}
            </select>
          </div>
          {formDoc.matricule && (
            <div style={{ padding:"10px 14px", background:"#EEF0FA", borderRadius:9, fontSize:12, color:"#1B2B6B", fontWeight:600 }}>
              Matricule : {formDoc.matricule}
            </div>
          )}
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalDocument(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formDoc.etudiant) return;
            const ref = `REF-2025-${String(documents.length+1).padStart(3,"0")}`;
            setDocuments(p=>[{ id:Date.now(), ...formDoc, ref, date:new Date().toLocaleDateString("fr-FR"), statut:"En cours" },...p]);
            setModalDocument(false);
            setFormDoc({ etudiant:"", matricule:"", type:TYPES_DOCS[0] });
          }}>
            <FileText size={14}/> Générer le document
          </button>
        </div>
      </Modal>

      {/* ══ MODAL Courrier ══ */}
      <Modal open={modalCourrier} onClose={()=>setModalCourrier(false)} title="Nouveau courrier" subtitle="Enregistrer un courrier entrant ou sortant">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={S.label}>Sens</label>
            <div style={{ display:"flex", gap:8 }}>
              {["entrant","sortant"].map(s=>(
                <button key={s} onClick={()=>setFormCourrier(p=>({...p,sens:s}))} style={{ flex:1, padding:"10px", border:`2px solid ${formCourrier.sens===s?"#1B2B6B":"#E8EAF4"}`, borderRadius:9, background: formCourrier.sens===s?"#EEF0FA":"#fff", color: formCourrier.sens===s?"#1B2B6B":"#6B6E8A", fontWeight:600, fontSize:13, cursor:"pointer", fontFamily:"'Poppins',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", gap:7 }}>
                  {s==="entrant"?<Inbox size={14}/>:<Send size={14}/>} {s==="entrant"?"Entrant":"Sortant"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={S.label}>Expéditeur / Destinataire</label>
            <input style={S.input} placeholder="Ex: Ministère de l'Enseignement Supérieur" value={formCourrier.expediteur} onChange={e=>setFormCourrier(p=>({...p,expediteur:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Objet</label>
            <input style={S.input} placeholder="Objet du courrier..." value={formCourrier.objet} onChange={e=>setFormCourrier(p=>({...p,objet:e.target.value}))}/>
          </div>
          <div>
            <label style={S.label}>Priorité</label>
            <select style={S.select} value={formCourrier.priorite} onChange={e=>setFormCourrier(p=>({...p,priorite:e.target.value}))}>
              {["Haute","Normale"].map(p=><option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalCourrier(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formCourrier.expediteur || !formCourrier.objet) return;
            const ref = `UATM-${formCourrier.sens==="entrant"?"IN":"OUT"}-${String(courriers.length+1).padStart(3,"0")}`;
            setCourriers(p=>[{ id:Date.now(), ...formCourrier, ref, date:new Date().toLocaleDateString("fr-FR"), statut: formCourrier.sens==="entrant"?"Non lu":"Envoyé" },...p]);
            setModalCourrier(false);
            setFormCourrier({ sens:"entrant", expediteur:"", objet:"", priorite:"Normale" });
          }}>
            <Send size={14}/> Enregistrer
          </button>
        </div>
      </Modal>

      {/* ══ MODAL Rendez-vous ══ */}
      <Modal open={modalRdv} onClose={()=>setModalRdv(false)} title="Nouveau rendez-vous" subtitle="Planifier un événement dans l'agenda">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[
            { label:"Titre de l'événement", key:"titre", placeholder:"Ex: Réunion pédagogique L2 Info" },
            { label:"Jour",                  key:"jour",  placeholder:"Ex: Lundi 19 mai" },
            { label:"Heure",                 key:"heure", placeholder:"Ex: 09h00–11h00" },
            { label:"Lieu",                  key:"lieu",  placeholder:"Ex: Salle de conférence A" },
            { label:"Participants",          key:"participants", placeholder:"Ex: Prof. Koffi, Direction..." },
          ].map(f=>(
            <div key={f.key}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} placeholder={f.placeholder} value={formRdv[f.key]} onChange={e=>setFormRdv(p=>({...p,[f.key]:e.target.value}))}/>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalRdv(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!formRdv.titre || !formRdv.jour) return;
            setRdvs(p=>[...p,{ id:Date.now(), ...formRdv, participants: formRdv.participants.split(",").map(s=>s.trim()), statut:"En attente" }]);
            setModalRdv(false);
            setFormRdv({ titre:"", heure:"", lieu:"", jour:"", participants:"" });
          }}>
            <Save size={14}/> Planifier
          </button>
        </div>
      </Modal>
    </div>
  );
}