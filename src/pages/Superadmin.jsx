import { useState, useEffect } from "react";
import {
    LayoutDashboard, Building2, Users, GraduationCap, BarChart3,
    Settings, Bell, LogOut, Menu, X, Plus, Search, Edit2, Trash2, Eye,
    ToggleLeft, ToggleRight, Save, ArrowUpRight, ArrowDownRight,
    Shield, Globe, Phone, MapPin, UserCheck, BookOpen, Activity, Star
} from "lucide-react";

// ═══════════════════════════════════════════════════════
//  DONNÉES INTÉGRÉES — conformes au mémoire
// ═══════════════════════════════════════════════════════

const CENTRES = [
  { id:1, nom:"UATM GASA — Calavi",     ville:"Calavi",     tel:"+229 21 30 11 11", statut:"Actif", dateCreation:"2010-09-01", etudiants:342, enseignants:28, taux:84 },
  { id:2, nom:"UATM GASA — Porto-Novo", ville:"Porto-Novo", tel:"+229 20 22 22 22", statut:"Actif", dateCreation:"2012-10-01", etudiants:187, enseignants:14, taux:79 },
  { id:3, nom:"UATM GASA — Gbégamey",   ville:"Gbégamey",   tel:"+229 21 33 33 33", statut:"Actif", dateCreation:"2014-09-01", etudiants:124, enseignants:10, taux:81 },
  { id:4, nom:"UATM GASA — Agla",       ville:"Agla",       tel:"+229 21 44 44 44", statut:"Actif", dateCreation:"2015-10-01", etudiants:98,  enseignants:8,  taux:77 },
  { id:5, nom:"UATM GASA — Akpakpa",    ville:"Akpakpa",    tel:"+229 21 55 55 55", statut:"Actif", dateCreation:"2016-09-01", etudiants:79,  enseignants:7,  taux:82 },
];

const FILIERES = [
  { id:1, nom:"Informatique de Gestion",  code:"IG", options:["SIL","GTR"], etudiants:187, actif:true  },
  { id:2, nom:"Gestion des Entreprises",  code:"GE", options:["GFC","MRH"], etudiants:214, actif:true  },
  { id:3, nom:"Comptabilité & Finance",   code:"CF", options:["CG","FE"],   etudiants:156, actif:true  },
  { id:4, nom:"Marketing & Commerce",     code:"MC", options:["MKG","CI"],  etudiants:98,  actif:true  },
  { id:5, nom:"Secrétariat de Direction", code:"SD", options:["SB"],        etudiants:72,  actif:false },
  { id:6, nom:"Logistique & Transport",   code:"LT", options:["TLI"],       etudiants:103, actif:true  },
];

const ADMINS = [
  { id:1, nom:"KPÈDÈKPO",   prenom:"Barnabé",   email:"admin.calavi@uatm-gasa.bj", tel:"+229 97 10 20 30", idCentre:1, statut:"Actif",   dernierLogin:"14/05/2025" },
  { id:2, nom:"DOSSOU",      prenom:"Fortunée",  email:"admin.pnovo@uatm-gasa.bj",  tel:"+229 96 20 30 40", idCentre:2, statut:"Actif",   dernierLogin:"14/05/2025" },
  { id:3, nom:"HOUNSOU",     prenom:"Marcel",    email:"admin.gbega@uatm-gasa.bj",  tel:"+229 95 30 40 50", idCentre:3, statut:"Actif",   dernierLogin:"13/05/2025" },
  { id:4, nom:"AGBODJAN",    prenom:"Clémentine",email:"admin.agla@uatm-gasa.bj",   tel:"+229 97 40 50 60", idCentre:4, statut:"Actif",   dernierLogin:"12/05/2025" },
  { id:5, nom:"ZANNOU",      prenom:"Rodrigue",  email:"admin.akpakpa@uatm-gasa.bj",tel:"+229 96 50 60 70", idCentre:5, statut:"Inactif", dernierLogin:"05/05/2025" },
];

const ALERTES = [
  { id:1, type:"danger",  titre:"Frais impayés en hausse",        detail:"Centre Calavi — 47 étudiants en retard de paiement",      date:"14/05/2025" },
  { id:2, type:"warning", titre:"Dossiers incomplets — Porto-Novo",detail:"18 inscriptions sans pièces justificatives déposées",     date:"13/05/2025" },
  { id:3, type:"info",    titre:"Nouveau centre demandé",          detail:"Demande d'ouverture d'un centre à Parakou en cours",      date:"12/05/2025" },
  { id:4, type:"success", titre:"Bulletins S1 générés — Calavi",  detail:"342 bulletins du Semestre 1 disponibles au téléchargement",date:"10/05/2025" },
];

const ACTIVITES = [
  { id:1, texte:"Admin Calavi a ajouté 12 nouveaux étudiants en L1 Informatique",  heure:"Il y a 15 min", c:"#1B2B6B" },
  { id:2, texte:"Bulletin S1 généré pour 342 étudiants — Centre Calavi",           heure:"Il y a 1h",     c:"#1A6B3C" },
  { id:3, texte:"Nouvel enseignant ajouté : Dr. Capo-Chichi Barnabé (Calavi)",     heure:"Il y a 2h",     c:"#1B2B6B" },
  { id:4, texte:"Frais de scolarité mis à jour pour l'année 2025-2026",            heure:"Hier 16h00",    c:"#7B4B1A" },
  { id:5, texte:"Compte admin Porto-Novo réinitialisé avec succès",                heure:"Hier 14h30",    c:"#6B6E8A" },
];

const fCFA = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

// ═══════════════════════════════════════════════════════
//  HOOK RESPONSIVE
// ═══════════════════════════════════════════════════════
const useBreakpoint = () => {
  const [bp, setBp] = useState("desktop");
  useEffect(() => {
    const fn = () => setBp(window.innerWidth < 640 ? "mobile" : window.innerWidth < 1024 ? "tablet" : "desktop");
    fn();
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return bp;
};

// ═══════════════════════════════════════════════════════
//  COMPOSANTS UTILITAIRES
// ═══════════════════════════════════════════════════════
const BADGE = {
  "Actif":    { bg:"#E8F5EF", text:"#1A6B3C" },
  "Inactif":  { bg:"#F4F6FB", text:"#6B6E8A" },
  "danger":   { bg:"#FEF0EF", text:"#C8281E" },
  "warning":  { bg:"#FBF4EE", text:"#7B4B1A" },
  "info":     { bg:"#EEF0FA", text:"#1B2B6B" },
  "success":  { bg:"#E8F5EF", text:"#1A6B3C" },
};

const Badge = ({ label, type }) => {
  const key = type || label;
  const s = BADGE[key] || { bg:"#F4F6FB", text:"#6B6E8A" };
  return (
    <span style={{ padding:"3px 10px", borderRadius:100, fontSize:11, fontWeight:600, background:s.bg, color:s.text, whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" }}>
      {label}
    </span>
  );
};

// Mini bar chart SVG intégré
const BarChart = ({ data }) => {
  const max = Math.max(...data.map(d => d.val), 1);
  const W = 300, H = 90, bw = 30, gap = 14;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H + 20}`} style={{ overflow:"visible" }}>
      {data.map((d, i) => {
        const h = Math.max((d.val / max) * H, 4);
        const x = i * (bw + gap);
        return (
          <g key={i}>
            <rect x={x} y={H - h} width={bw} height={h} rx={5}
              fill={i === data.length - 1 ? "#1B2B6B" : "#C5CBE8"} />
            <text x={x + bw / 2} y={H + 14} textAnchor="middle"
              fontSize={9} fill="#6B6E8A" fontFamily="Poppins,sans-serif">{d.label}</text>
            <text x={x + bw / 2} y={H - h - 4} textAnchor="middle"
              fontSize={9} fill="#1B2B6B" fontWeight="700" fontFamily="Poppins,sans-serif">{d.val}</text>
          </g>
        );
      })}
    </svg>
  );
};

// Donut chart SVG
const Donut = ({ data }) => {
  const total = data.reduce((a, d) => a + d.val, 0);
  const R = 44, cx = 54, cy = 54, stroke = 18;
  let offset = 0;
  const circ = 2 * Math.PI * R;
  return (
    <svg width={108} height={108} viewBox="0 0 108 108">
      {data.map((d, i) => {
        const pct = d.val / total;
        const dash = pct * circ;
        const gap = circ - dash;
        const rot = offset * 360 - 90;
        offset += pct;
        return (
          <circle key={i} cx={cx} cy={cy} r={R}
            fill="none" stroke={d.color} strokeWidth={stroke}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={0}
            transform={`rotate(${rot} ${cx} ${cy})`}
            style={{ transition:"stroke-dasharray .5s" }}
          />
        );
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={16} fontWeight="700" fill="#12111A" fontFamily="Poppins,sans-serif">
        {total}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize={9} fill="#6B6E8A" fontFamily="Poppins,sans-serif">
        Étudiants
      </text>
    </svg>
  );
};

// Modal
const Modal = ({ open, onClose, title, subtitle, children, width = 520 }) => {
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(10,15,40,0.55)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:18, width:"100%", maxWidth:width, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(10,15,40,0.25)" }}>
        <div style={{ padding:"20px 26px", borderBottom:"1px solid #EEF0F8", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:"#fff", zIndex:1 }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" }}>{title}</div>
            {subtitle && <div style={{ fontSize:12, color:"#6B6E8A", marginTop:2 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ background:"#F4F6FB", border:"none", borderRadius:8, width:32, height:32, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <X size={15} color="#6B6E8A" />
          </button>
        </div>
        <div style={{ padding:"22px 26px" }}>{children}</div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
//  COMPOSANT PRINCIPAL
// ═══════════════════════════════════════════════════════
export default function SuperAdmin() {
  const bp       = useBreakpoint();
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";

  const [page, setPage]       = useState("dashboard");
  const [sidebar, setSidebar] = useState(true);
  const [drawer, setDrawer]   = useState(false);
  const [search, setSearch]   = useState("");

  // États données
  const [centres, setCentres]   = useState(CENTRES);
  const [filieres, setFilieres] = useState(FILIERES);
  const [admins, setAdmins]     = useState(ADMINS);

  // Modals
  const [modalCentre,  setModalCentre]  = useState(false);
  const [modalAdmin,   setModalAdmin]   = useState(false);
  const [modalFiliere, setModalFiliere] = useState(false);
  const [editCentre,   setEditCentre]   = useState(null);
  const [editAdmin,    setEditAdmin]    = useState(null);

  // Forms
  const [fCentre,  setFCentre]  = useState({ nom:"", ville:"", tel:"", statut:"Actif" });
  const [fAdmin,   setFAdmin]   = useState({ nom:"", prenom:"", email:"", tel:"", idCentre:1, statut:"Actif" });
  const [fFiliere, setFFiliere] = useState({ nom:"", code:"", options:"", actif:true });

  const goTo = (p) => { setPage(p); if (isMobile) setDrawer(false); };

  // ── Styles ──
  const S = {
    page:     { flex:1, overflowY:"auto", padding: isMobile ? "16px" : "26px 30px", background:"#F4F6FB", height:"100%" },
    card:     { background:"#fff", borderRadius:14, border:"1px solid #EEF0F8", boxShadow:"0 1px 12px rgba(27,43,107,0.05)", padding:"22px" },
    th:       { padding:"11px 16px", fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", borderBottom:"1px solid #EEF0F8", textAlign:"left", whiteSpace:"nowrap", fontFamily:"'Poppins',sans-serif" },
    td:       { padding:"13px 16px", fontSize:13, color:"#12111A", borderBottom:"1px solid #F4F6FB", verticalAlign:"middle", fontFamily:"'Poppins',sans-serif" },
    label:    { fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:6, display:"block", fontFamily:"'Poppins',sans-serif" },
    input:    { width:"100%", padding:"10px 14px", border:"1.5px solid #E8EAF4", borderRadius:9, fontSize:13, fontFamily:"'Poppins',sans-serif", outline:"none", color:"#12111A", background:"#FAFBFF" },
    select:   { width:"100%", padding:"10px 14px", border:"1.5px solid #E8EAF4", borderRadius:9, fontSize:13, fontFamily:"'Poppins',sans-serif", outline:"none", color:"#12111A", background:"#FAFBFF", cursor:"pointer" },
    btnPrim:  { display:"inline-flex", alignItems:"center", gap:7, padding:"10px 20px", background:"#1B2B6B", color:"#fff", border:"none", borderRadius:9, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif" },
    btnGhost: { display:"inline-flex", alignItems:"center", gap:7, padding:"9px 14px", background:"transparent", color:"#6B6E8A", border:"1px solid #E8EAF4", borderRadius:9, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif" },
    btnRed:   { display:"inline-flex", alignItems:"center", gap:7, padding:"9px 14px", background:"#C8281E", color:"#fff", border:"none", borderRadius:9, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Poppins',sans-serif" },
    h1:       { fontSize: isMobile ? 18 : 21, fontWeight:700, color:"#12111A", fontFamily:"'Poppins',sans-serif" },
    sub:      { fontSize:12, color:"#6B6E8A", marginTop:3, fontFamily:"'Poppins',sans-serif" },
  };

  const cols = (n) => ({
    display:"grid",
    gridTemplateColumns: isMobile ? "1fr" : isTablet ? `repeat(${Math.min(n,2)},1fr)` : `repeat(${n},1fr)`,
    gap: isMobile ? 12 : 16,
  });

  const NAV = [
    { id:"dashboard",   label:"Tableau de bord",       icon:<LayoutDashboard size={18}/> },
    { id:"centres",     label:"Gestion des Centres",    icon:<Building2 size={18}/> },
    { id:"admins",      label:"Administrateurs",         icon:<Shield size={18}/> },
    { id:"filieres",    label:"Filières & Options",     icon:<BookOpen size={18}/> },
    { id:"utilisateurs",label:"Tous les utilisateurs",  icon:<Users size={18}/> },
    { id:"statistiques",label:"Statistiques globales",  icon:<BarChart3 size={18}/> },
    { id:"parametres",  label:"Paramètres système",     icon:<Settings size={18}/> },
  ];

  // ═══════════════════════════════════════
  //  PAGE — DASHBOARD
  // ═══════════════════════════════════════
  const PageDashboard = () => {
    const totalEtudiants  = centres.reduce((a, c) => a + c.etudiants, 0);
    const totalEnseignants= centres.reduce((a, c) => a + c.enseignants, 0);
    const tauxMoyen       = Math.round(centres.reduce((a, c) => a + c.taux, 0) / centres.length);
    const centresActifs   = centres.filter(c => c.statut === "Actif").length;

    const kpis = [
      { label:"Total étudiants",    val: totalEtudiants,   sub:"+36 ce mois",           icon:<GraduationCap size={22} color="#1B2B6B"/>, bg:"#EEF0FA", c:"#1B2B6B", trend:"up"   },
      { label:"Total enseignants",  val: totalEnseignants, sub:"Sur les 5 centres",      icon:<UserCheck size={22} color="#1A6B3C"/>,    bg:"#E8F5EF", c:"#1A6B3C", trend:"up"   },
      { label:"Taux de présence",   val: tauxMoyen+"%",    sub:"Moyenne tous centres",   icon:<Activity size={22} color="#7B4B1A"/>,     bg:"#FBF4EE", c:"#7B4B1A", trend:"down" },
      { label:"Centres actifs",     val: centresActifs+"/"+centres.length, sub:"Bénin", icon:<Building2 size={22} color="#C8281E"/>,    bg:"#FEF0EF", c:"#C8281E", trend:"up"   },
    ];

    const barData = centres.map(c => ({ label: c.ville.substring(0,5), val: c.etudiants }));
    const donutData = filieres.filter(f=>f.actif).map((f, i) => ({
      label: f.code, val: f.etudiants,
      color: ["#1B2B6B","#1A6B3C","#7B4B1A","#C8281E","#6B3C7B"][i % 5],
    }));

    return (
      <div style={S.page}>
        <div style={{ marginBottom:22 }}>
          <div style={S.h1}>Tableau de bord global</div>
          <div style={S.sub}>Mercredi 14 mai 2025 · Supervision de tous les centres UATM GASA</div>
        </div>

        {/* KPIs */}
        <div style={{ ...cols(4), marginBottom:20 }}>
          {kpis.map(k => (
            <div key={k.label} style={S.card}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:k.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{k.icon}</div>
                <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, fontWeight:600, color: k.trend==="up"?"#1A6B3C":"#C8281E" }}>
                  {k.trend==="up" ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
                  {k.trend==="up" ? "hausse" : "baisse"}
                </span>
              </div>
              <div style={{ fontSize: isMobile ? 26:32, fontWeight:800, color:k.c, lineHeight:1, fontFamily:"'Poppins',sans-serif" }}>{k.val}</div>
              <div style={{ fontSize:12, fontWeight:700, color:"#12111A", marginTop:5 }}>{k.label}</div>
              <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Graphiques + alertes */}
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr": isTablet?"1fr":"1fr 1fr 1fr", gap:16, marginBottom:20 }}>
          {/* Étudiants par centre */}
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:4 }}>Étudiants par centre</div>
            <div style={{ fontSize:11, color:"#6B6E8A", marginBottom:16 }}>Effectifs 2024–2025</div>
            <BarChart data={barData}/>
          </div>

          {/* Répartition filières */}
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:16 }}>Répartition par filière</div>
            <div style={{ display:"flex", alignItems:"center", gap:20 }}>
              <Donut data={donutData}/>
              <div style={{ flex:1 }}>
                {donutData.map(d => (
                  <div key={d.label} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
                    <div style={{ width:9, height:9, borderRadius:2, background:d.color, flexShrink:0 }}/>
                    <span style={{ fontSize:11, color:"#6B6E8A" }}>{d.label}</span>
                    <span style={{ fontSize:11, fontWeight:700, color:"#12111A", marginLeft:"auto" }}>{d.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alertes */}
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:14 }}>Alertes système</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {ALERTES.map(a => (
                <div key={a.id} style={{ padding:"10px 12px", background: BADGE[a.type]?.bg || "#F4F6FB", borderRadius:10, borderLeft:`3px solid ${a.type==="danger"?"#C8281E":a.type==="warning"?"#7B4B1A":a.type==="success"?"#1A6B3C":"#1B2B6B"}` }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#12111A" }}>{a.titre}</div>
                  <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{a.detail}</div>
                  <div style={{ fontSize:10, color:"#A0A3B5", marginTop:4 }}>{a.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tableau centres rapide */}
        <div style={S.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A" }}>État des centres</div>
            <button style={S.btnGhost} onClick={() => goTo("centres")}><Eye size={13}/> Voir tout</button>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
              <thead>
                <tr style={{ background:"#F8F9FE" }}>
                  <th style={S.th}>Centre</th>
                  <th style={S.th}>Ville</th>
                  <th style={S.th}>Étudiants</th>
                  <th style={S.th}>Enseignants</th>
                  <th style={S.th}>Taux présence</th>
                  <th style={S.th}>Statut</th>
                </tr>
              </thead>
              <tbody>
                {centres.map(c => (
                  <tr key={c.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FE"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                    <td style={S.td}><span style={{ fontWeight:700 }}>{c.nom}</span></td>
                    <td style={S.td}><span style={{ color:"#6B6E8A", fontSize:12 }}>{c.ville}</span></td>
                    <td style={S.td}><span style={{ fontWeight:700, color:"#1B2B6B" }}>{c.etudiants}</span></td>
                    <td style={S.td}><span style={{ fontWeight:600 }}>{c.enseignants}</span></td>
                    <td style={S.td}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ flex:1, minWidth:60, height:6, borderRadius:100, background:"#E8EAF0", overflow:"hidden" }}>
                          <div style={{ width:`${c.taux}%`, height:"100%", background: c.taux>=80?"#1A6B3C":c.taux>=70?"#7B4B1A":"#C8281E", borderRadius:100 }}/>
                        </div>
                        <span style={{ fontSize:11, fontWeight:700, color: c.taux>=80?"#1A6B3C":c.taux>=70?"#7B4B1A":"#C8281E" }}>{c.taux}%</span>
                      </div>
                    </td>
                    <td style={S.td}><Badge label={c.statut}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activités */}
        {!isMobile && (
          <div style={{ ...S.card, marginTop:16 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:14 }}>Activités récentes</div>
            <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
              {ACTIVITES.map((a, i) => (
                <div key={a.id} style={{ display:"flex", gap:14, padding:"12px 0", borderBottom: i<ACTIVITES.length-1?"1px solid #F4F6FB":"none" }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:a.c, marginTop:5, flexShrink:0 }}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, color:"#12111A" }}>{a.texte}</div>
                    <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{a.heure}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════
  //  PAGE — CENTRES
  // ═══════════════════════════════════════
  const PageCentres = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
        <div>
          <div style={S.h1}>Gestion des Centres</div>
          <div style={S.sub}>{centres.length} centres · République du Bénin</div>
        </div>
        <button style={S.btnPrim} onClick={() => { setEditCentre(null); setFCentre({ nom:"", ville:"", tel:"", statut:"Actif" }); setModalCentre(true); }}>
          <Plus size={15}/> Nouveau centre
        </button>
      </div>

      <div style={{ ...cols(isMobile?1:isTablet?2:3), marginBottom:20 }}>
        {centres.map(c => (
          <div key={c.id} style={{ ...S.card, borderTop:`3px solid ${c.statut==="Actif"?"#1B2B6B":"#E8EAF0"}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
              <div style={{ width:46, height:46, borderRadius:12, background: c.statut==="Actif"?"#EEF0FA":"#F4F6FB", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Building2 size={22} color={c.statut==="Actif"?"#1B2B6B":"#6B6E8A"}/>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Badge label={c.statut}/>
                <button onClick={() => setCentres(p => p.map(x => x.id===c.id ? {...x, statut: x.statut==="Actif"?"Inactif":"Actif"} : x))} style={{ background:"none", border:"none", cursor:"pointer" }}>
                  {c.statut==="Actif" ? <ToggleRight size={22} color="#1A6B3C"/> : <ToggleLeft size={22} color="#6B6E8A"/>}
                </button>
              </div>
            </div>

            <div style={{ fontSize:15, fontWeight:700, color:"#12111A", marginBottom:4 }}>{c.nom}</div>
            <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#6B6E8A", marginBottom:16 }}>
              <MapPin size={12}/> {c.ville} · Ouvert depuis {new Date(c.dateCreation).getFullYear()}
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, padding:"14px 0", borderTop:"1px solid #F0F2F8", borderBottom:"1px solid #F0F2F8", marginBottom:14 }}>
              {[
                { val:c.etudiants, label:"Étudiants",   c:"#1B2B6B" },
                { val:c.enseignants,label:"Enseignants", c:"#1A6B3C" },
                { val:c.taux+"%",  label:"Présence",    c: c.taux>=80?"#1A6B3C":"#7B4B1A" },
              ].map(s => (
                <div key={s.label} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:20, fontWeight:800, color:s.c }}>{s.val}</div>
                  <div style={{ fontSize:9, fontWeight:600, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"0.8px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ fontSize:12, color:"#6B6E8A", display:"flex", alignItems:"center", gap:5, marginBottom:14 }}>
              <Phone size={12}/> {c.tel}
            </div>

            <div style={{ display:"flex", gap:8 }}>
              <button style={{ ...S.btnGhost, flex:1, justifyContent:"center" }} onClick={() => { setEditCentre(c); setFCentre({ nom:c.nom, ville:c.ville, tel:c.tel, statut:c.statut }); setModalCentre(true); }}>
                <Edit2 size={13}/> Modifier
              </button>
              <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={() => setCentres(p => p.filter(x => x.id !== c.id))}>
                <Trash2 size={13}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ═══════════════════════════════════════
  //  PAGE — ADMINISTRATEURS
  // ═══════════════════════════════════════
  const PageAdmins = () => {
    const filtered = admins.filter(a =>
      `${a.nom} ${a.prenom}`.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div style={S.page}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
          <div>
            <div style={S.h1}>Administrateurs des centres</div>
            <div style={S.sub}>{admins.length} compte(s) · {admins.filter(a=>a.statut==="Actif").length} actifs</div>
          </div>
          <button style={S.btnPrim} onClick={() => { setEditAdmin(null); setFAdmin({ nom:"", prenom:"", email:"", tel:"", idCentre:1, statut:"Actif" }); setModalAdmin(true); }}>
            <Plus size={15}/> Nouvel administrateur
          </button>
        </div>

        <div style={{ ...S.card, padding:14, marginBottom:16 }}>
          <div style={{ position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#6B6E8A" }}/>
            <input style={{ ...S.input, paddingLeft:36 }} placeholder="Rechercher un administrateur..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
        </div>

        {isMobile ? (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {filtered.map(a => {
              const centre = centres.find(c => c.id === a.idCentre);
              return (
                <div key={a.id} style={S.card}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                      <div style={{ width:38, height:38, borderRadius:10, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:"#1B2B6B" }}>
                        {a.nom[0]}{a.prenom[0]}
                      </div>
                      <div>
                        <div style={{ fontSize:13, fontWeight:700, color:"#12111A" }}>{a.nom} {a.prenom}</div>
                        <div style={{ fontSize:11, color:"#6B6E8A" }}>{centre?.ville}</div>
                      </div>
                    </div>
                    <Badge label={a.statut}/>
                  </div>
                  <div style={{ fontSize:11, color:"#1B2B6B", fontWeight:600, marginBottom:10 }}>{a.email}</div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button style={S.btnGhost} onClick={() => { setEditAdmin(a); setFAdmin({...a}); setModalAdmin(true); }}><Edit2 size={13}/></button>
                    <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={() => setAdmins(p=>p.map(x=>x.id===a.id?{...x,statut:x.statut==="Actif"?"Inactif":"Actif"}:x))}>
                      {a.statut==="Actif"?"Désactiver":"Activer"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ ...S.card, padding:0, overflow:"hidden" }}>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:600 }}>
                <thead>
                  <tr style={{ background:"#F8F9FE" }}>
                    <th style={S.th}>Administrateur</th>
                    <th style={S.th}>Centre assigné</th>
                    <th style={S.th}>Email</th>
                    {!isTablet && <th style={S.th}>Téléphone</th>}
                    <th style={S.th}>Statut</th>
                    {!isTablet && <th style={S.th}>Dernier accès</th>}
                    <th style={S.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(a => {
                    const centre = centres.find(c => c.id === a.idCentre);
                    return (
                      <tr key={a.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FE"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                        <td style={S.td}>
                          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                            <div style={{ width:36, height:36, borderRadius:10, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#1B2B6B", flexShrink:0 }}>
                              {a.nom[0]}{a.prenom[0]}
                            </div>
                            <div>
                              <div style={{ fontSize:13, fontWeight:700, color:"#12111A" }}>{a.nom} {a.prenom}</div>
                              <div style={{ fontSize:11, color:"#6B6E8A" }}>Directeur pédagogique</div>
                            </div>
                          </div>
                        </td>
                        <td style={S.td}>
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <Building2 size={13} color="#1B2B6B"/>
                            <span style={{ fontSize:12, fontWeight:600, color:"#1B2B6B" }}>{centre?.ville || "—"}</span>
                          </div>
                        </td>
                        <td style={S.td}><span style={{ fontSize:12 }}>{a.email}</span></td>
                        {!isTablet && <td style={S.td}><span style={{ fontSize:11, color:"#1B2B6B", fontWeight:600 }}>{a.tel}</span></td>}
                        <td style={S.td}><Badge label={a.statut}/></td>
                        {!isTablet && <td style={S.td}><span style={{ fontSize:11, color:"#6B6E8A" }}>{a.dernierLogin}</span></td>}
                        <td style={S.td}>
                          <div style={{ display:"flex", gap:6 }}>
                            <button style={S.btnGhost} onClick={() => { setEditAdmin(a); setFAdmin({...a}); setModalAdmin(true); }}><Edit2 size={13}/></button>
                            <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={() => setAdmins(p=>p.map(x=>x.id===a.id?{...x,statut:x.statut==="Actif"?"Inactif":"Actif"}:x))}>
                              {a.statut==="Actif" ? <ToggleLeft size={14}/> : <ToggleRight size={14}/>}
                            </button>
                            <button style={{ ...S.btnGhost, color:"#C8281E", borderColor:"#FADADB" }} onClick={() => setAdmins(p=>p.filter(x=>x.id!==a.id))}><Trash2 size={13}/></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════
  //  PAGE — FILIÈRES & OPTIONS
  // ═══════════════════════════════════════
  const PageFilieres = () => (
    <div style={S.page}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", flexDirection: isMobile?"column":"row", gap:12, marginBottom:22 }}>
        <div>
          <div style={S.h1}>Filières & Options</div>
          <div style={S.sub}>{filieres.length} filières · {filieres.reduce((a,f)=>a+f.options.length,0)} options</div>
        </div>
        <button style={S.btnPrim} onClick={() => { setFFiliere({ nom:"", code:"", options:"", actif:true }); setModalFiliere(true); }}>
          <Plus size={15}/> Nouvelle filière
        </button>
      </div>
      <div style={{ ...cols(isMobile?1:isTablet?2:3) }}>
        {filieres.map(f => (
          <div key={f.id} style={{ ...S.card, borderTop:`3px solid ${f.actif?"#1B2B6B":"#E8EAF0"}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div style={{ width:44, height:44, borderRadius:11, background: f.actif?"#EEF0FA":"#F4F6FB", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <BookOpen size={20} color={f.actif?"#1B2B6B":"#6B6E8A"}/>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Badge label={f.actif?"Actif":"Inactif"}/>
                <button onClick={() => setFilieres(p=>p.map(x=>x.id===f.id?{...x,actif:!x.actif}:x))} style={{ background:"none", border:"none", cursor:"pointer" }}>
                  {f.actif ? <ToggleRight size={20} color="#1A6B3C"/> : <ToggleLeft size={20} color="#6B6E8A"/>}
                </button>
              </div>
            </div>
            <div style={{ fontSize:15, fontWeight:700, color:"#12111A", marginBottom:3 }}>{f.nom}</div>
            <div style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", letterSpacing:1, marginBottom:12 }}>Code : {f.code}</div>
            <div style={{ marginBottom:14 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:8 }}>Options</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                {f.options.map(o => (
                  <span key={o} style={{ padding:"4px 12px", background:"#EEF0FA", color:"#1B2B6B", borderRadius:100, fontSize:11, fontWeight:700 }}>{o}</span>
                ))}
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid #F0F2F8" }}>
              <div>
                <span style={{ fontSize:22, fontWeight:800, color:"#1B2B6B" }}>{f.etudiants}</span>
                <span style={{ fontSize:10, color:"#6B6E8A", marginLeft:5, textTransform:"uppercase", letterSpacing:"0.8px" }}>étudiants</span>
              </div>
              <button style={S.btnGhost} onClick={() => setFilieres(p=>p.filter(x=>x.id!==f.id))}><Trash2 size={13}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ═══════════════════════════════════════
  //  PAGE — STATISTIQUES
  // ═══════════════════════════════════════
  const PageStats = () => (
    <div style={S.page}>
      <div style={{ marginBottom:22 }}>
        <div style={S.h1}>Statistiques globales</div>
        <div style={S.sub}>Vue consolidée de tous les centres · Année 2024–2025</div>
      </div>
      <div style={{ ...cols(isMobile?1:isTablet?2:3), marginBottom:20 }}>
        {[
          { label:"Total inscriptions",    val:"830",   sub:"Tous centres confondus",       c:"#1B2B6B", bg:"#EEF0FA" },
          { label:"Dossiers complets",      val:"672",   sub:"81% des dossiers",             c:"#1A6B3C", bg:"#E8F5EF" },
          { label:"Bulletins générés S1",  val:"830",   sub:"100% émis",                    c:"#1A6B3C", bg:"#E8F5EF" },
          { label:"Frais collectés",       val:"145 M", sub:"FCFA · exercice 2024-2025",    c:"#7B4B1A", bg:"#FBF4EE" },
          { label:"Frais en attente",      val:"23 M",  sub:"FCFA à collecter",             c:"#C8281E", bg:"#FEF0EF" },
          { label:"Absences signalées",    val:"247",   sub:"Cette semaine (tous centres)", c:"#C8281E", bg:"#FEF0EF" },
        ].map(k => (
          <div key={k.label} style={{ ...S.card }}>
            <div style={{ fontSize: isMobile?22:28, fontWeight:800, color:k.c, fontFamily:"'Poppins',sans-serif" }}>{k.val}</div>
            <div style={{ fontSize:12, fontWeight:700, color:"#12111A", marginTop:5 }}>{k.label}</div>
            <div style={{ fontSize:11, color:"#6B6E8A", marginTop:2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Tableau comparatif centres */}
      <div style={S.card}>
        <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:16 }}>Comparaison des centres</div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
            <thead>
              <tr style={{ background:"#F8F9FE" }}>
                <th style={S.th}>Centre</th>
                <th style={S.th}>Étudiants</th>
                <th style={S.th}>Enseignants</th>
                <th style={S.th}>Taux présence</th>
                <th style={S.th}>Performance</th>
              </tr>
            </thead>
            <tbody>
              {centres.map(c => (
                <tr key={c.id} onMouseEnter={e=>e.currentTarget.style.background="#F8F9FE"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                  <td style={S.td}><span style={{ fontWeight:700 }}>{c.nom}</span></td>
                  <td style={S.td}><span style={{ fontWeight:700, color:"#1B2B6B" }}>{c.etudiants}</span></td>
                  <td style={S.td}><span style={{ fontWeight:600 }}>{c.enseignants}</span></td>
                  <td style={S.td}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ flex:1, minWidth:80, height:7, borderRadius:100, background:"#E8EAF0" }}>
                        <div style={{ width:`${c.taux}%`, height:"100%", background: c.taux>=82?"#1A6B3C":"#7B4B1A", borderRadius:100 }}/>
                      </div>
                      <span style={{ fontSize:11, fontWeight:700, color: c.taux>=82?"#1A6B3C":"#7B4B1A" }}>{c.taux}%</span>
                    </div>
                  </td>
                  <td style={S.td}>
                    <span style={{ padding:"3px 10px", borderRadius:100, fontSize:11, fontWeight:700, background: c.taux>=82?"#E8F5EF":"#FBF4EE", color: c.taux>=82?"#1A6B3C":"#7B4B1A" }}>
                      {c.taux>=82 ? "Bon" : "Moyen"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ═══════════════════════════════════════
  //  PAGE — PARAMÈTRES
  // ═══════════════════════════════════════
  const PageParametres = () => (
    <div style={S.page}>
      <div style={{ marginBottom:22 }}>
        <div style={S.h1}>Paramètres système</div>
        <div style={S.sub}>Configuration globale de la plateforme e-GASA</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:16 }}>
        <div style={S.card}>
          <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
            <Globe size={16} color="#1B2B6B"/> Informations générales
          </div>
          {[
            { label:"Nom de l'institution", val:"UATM GASA FORMATION" },
            { label:"Siège social",          val:"Calavi, République du Bénin" },
            { label:"Téléphone",             val:"+229 21 30 00 00" },
            { label:"Email institutionnel",  val:"contact@uatm-gasa.bj" },
            { label:"Site web",              val:"www.uatm-gasa.bj" },
          ].map(f => (
            <div key={f.label} style={{ marginBottom:14 }}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} defaultValue={f.val}/>
            </div>
          ))}
          <button style={S.btnPrim}><Save size={14}/> Enregistrer</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <Star size={16} color="#1B2B6B"/> Année académique en cours
            </div>
            {[
              { label:"Année",        val:"2024–2025"  },
              { label:"Début S1",     val:"01/10/2024" },
              { label:"Fin S1",       val:"28/02/2025" },
              { label:"Début S2",     val:"10/03/2025" },
              { label:"Fin S2",       val:"31/07/2025" },
            ].map(f => (
              <div key={f.label} style={{ marginBottom:12 }}>
                <label style={S.label}>{f.label}</label>
                <input style={S.input} defaultValue={f.val}/>
              </div>
            ))}
            <button style={S.btnPrim}><Save size={14}/> Enregistrer</button>
          </div>
          <div style={S.card}>
            <div style={{ fontSize:14, fontWeight:700, color:"#12111A", marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
              <Shield size={16} color="#1B2B6B"/> Sécurité
            </div>
            {[
              { label:"Tentatives connexion max", val:"3" },
              { label:"Durée session (heures)",   val:"8" },
            ].map(f => (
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

  const PageUtilisateurs = () => (
    <div style={S.page}>
      <div style={{ marginBottom:22 }}>
        <div style={S.h1}>Tous les utilisateurs</div>
        <div style={S.sub}>Vue globale de tous les comptes actifs sur la plateforme</div>
      </div>
      <div style={{ ...cols(isMobile?2:5), marginBottom:20 }}>
        {[
          { label:"Administrateurs",  val:5,  c:"#1B2B6B", bg:"#EEF0FA" },
          { label:"Surveillants",     val:8,  c:"#7B4B1A", bg:"#FBF4EE" },
          { label:"Enseignants",      val:54, c:"#1A6B3C", bg:"#E8F5EF" },
          { label:"Secrétaires",      val:10, c:"#6B3C7B", bg:"#F5EEF8" },
          { label:"Service Examens",  val:5,  c:"#C8281E", bg:"#FEF0EF" },
        ].map(k => (
          <div key={k.label} style={{ ...S.card, textAlign:"center" }}>
            <div style={{ fontSize:28, fontWeight:800, color:k.c }}>{k.val}</div>
            <div style={{ fontSize:10, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"0.8px", marginTop:4 }}>{k.label}</div>
          </div>
        ))}
      </div>
      <div style={{ ...S.card, padding:"20px", textAlign:"center" }}>
        <Users size={32} color="#C5CBE8" style={{ marginBottom:12 }}/>
        <div style={{ fontSize:14, fontWeight:700, color:"#6B6E8A", marginBottom:6 }}>Gestion détaillée par rôle</div>
        <div style={{ fontSize:12, color:"#A0A3B5" }}>Accédez aux interfaces spécifiques (Admin, Surveillant, etc.) pour gérer chaque profil en détail.</div>
      </div>
    </div>
  );

  const PAGES = {
    dashboard:    <PageDashboard/>,
    centres:      <PageCentres/>,
    admins:       <PageAdmins/>,
    filieres:     <PageFilieres/>,
    utilisateurs: <PageUtilisateurs/>,
    statistiques: <PageStats/>,
    parametres:   <PageParametres/>,
  };

  // ═══════════════════════════════════════
  //  SIDEBAR
  // ═══════════════════════════════════════
  const SidebarContent = ({ collapsed }) => (
    <>
      <div style={{ padding:"0 14px", height:64, display:"flex", alignItems:"center", gap:10, borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
        <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <img src="/logo_uatm.png" alt="Logo" style={{ width:28, height:28, objectFit:"contain" }} onError={e=>e.target.style.display="none"}/>
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#fff", fontFamily:"'Poppins',sans-serif" }}>e-GASA</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", letterSpacing:"1.5px", textTransform:"uppercase" }}>Super Admin</div>
          </div>
        )}
        {!isMobile && (
          <button onClick={()=>setSidebar(!sidebar)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.08)", border:"none", borderRadius:7, width:28, height:28, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Menu size={14} color="rgba(255,255,255,0.6)"/>
          </button>
        )}
      </div>

      <div style={{ padding:"12px 10px", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 6px" }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"rgba(200,40,30,0.3)", border:"1px solid rgba(200,40,30,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#fff", flexShrink:0 }}>SA</div>
          {!collapsed && (
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff", fontFamily:"'Poppins',sans-serif" }}>Théophane AHOUANSOU</div>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:"#4ADE80" }}/>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>Super Administrateur</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav style={{ flex:1, overflowY:"auto", padding:"8px 6px" }}>
        {!collapsed && <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.28)", letterSpacing:"1.8px", textTransform:"uppercase", padding:"8px 8px 4px", fontFamily:"'Poppins',sans-serif" }}>Navigation</div>}
        {NAV.map(n => {
          const active = page === n.id;
          return (
            <button key={n.id} onClick={()=>goTo(n.id)} style={{
              width:"100%", display:"flex", alignItems:"center", gap:10,
              padding: collapsed ? "11px":"10px 10px",
              justifyContent: collapsed ? "center":"flex-start",
              marginBottom:2,
              background: active ? "rgba(255,255,255,0.14)":"transparent",
              border:"none", borderRadius:9, cursor:"pointer",
              color: active ? "#fff":"rgba(255,255,255,0.52)",
              fontFamily:"'Poppins',sans-serif", fontSize:13,
              fontWeight: active ? 600:400,
              transition:"all .15s", position:"relative",
            }}>
              <span style={{ flexShrink:0, color: active?"#fff":"rgba(255,255,255,0.45)" }}>{n.icon}</span>
              {!collapsed && <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{n.label}</span>}
              {active && !collapsed && <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", width:3, height:18, background:"#fff", borderRadius:"3px 0 0 3px" }}/>}
            </button>
          );
        })}
      </nav>

      <div style={{ padding:"10px 6px", borderTop:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
        <button style={{ width:"100%", display:"flex", alignItems:"center", gap:10, justifyContent: collapsed?"center":"flex-start", padding: collapsed?"11px":"10px", background:"transparent", border:"none", borderRadius:9, cursor:"pointer", color:"rgba(255,255,255,0.38)", fontFamily:"'Poppins',sans-serif", fontSize:13 }}
          onClick={()=>{ sessionStorage.removeItem("egasa_user"); window.location.href="/login"; }}>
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
        ::-webkit-scrollbar-thumb { background:#D0D3E8; border-radius:10px; }
        button { transition: opacity .15s; }
        button:hover { opacity:.88; }
      `}</style>

      {/* Sidebar desktop — sticky dans flex */}
      {!isMobile && (
        <aside style={{
          width: sidebar ? 240 : 64, minWidth: sidebar ? 240 : 64,
          height:"100vh", background:"#1B2B6B",
          display:"flex", flexDirection:"column",
          transition:"width .25s ease, min-width .25s ease",
          overflow:"hidden",
          boxShadow:"2px 0 20px rgba(27,43,107,0.15)",
          position:"sticky", top:0, alignSelf:"flex-start",
          flexShrink:0, zIndex:20,
        }}>
          <SidebarContent collapsed={!sidebar}/>
        </aside>
      )}

      {/* Drawer mobile */}
      {isMobile && drawer && (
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

      {/* Main */}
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
              {!isMobile && <div style={{ fontSize:11, color:"#6B6E8A" }}>UATM GASA FORMATION · 5 Centres · Bénin</div>}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {!isMobile && (
              <div style={{ fontSize:12, color:"#6B6E8A", background:"#F4F6FB", padding:"6px 14px", borderRadius:8, fontWeight:600 }}>
                14 mai 2025
              </div>
            )}
            <button style={{ background:"#F4F6FB", border:"1px solid #EEF0F8", borderRadius:9, width:38, height:38, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell size={17} color="#1B2B6B"/>
              <div style={{ position:"absolute", top:7, right:7, width:8, height:8, borderRadius:"50%", background:"#C8281E" }}/>
            </button>
            {!isMobile && (
              <div style={{ display:"flex", alignItems:"center", gap:9, padding:"6px 14px 6px 8px", background:"#FEF0EF", border:"1px solid #FADADB", borderRadius:10 }}>
                <div style={{ width:30, height:30, borderRadius:8, background:"rgba(200,40,30,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#C8281E" }}>SA</div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#12111A" }}>T. AHOUANSOU</div>
                  <div style={{ fontSize:10, color:"#C8281E", fontWeight:600 }}>Super Admin</div>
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

      {/* MODAL — Centre */}
      <Modal open={modalCentre} onClose={()=>setModalCentre(false)} title={editCentre ? "Modifier le centre" : "Nouveau centre"} subtitle="Centre UATM GASA Formation">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[
            { label:"Nom du centre", key:"nom",   placeholder:"Ex: UATM GASA — Parakou" },
            { label:"Ville",         key:"ville",  placeholder:"Ex: Parakou" },
            { label:"Téléphone",     key:"tel",    placeholder:"+229 XX XX XX XX" },
          ].map(f => (
            <div key={f.key}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} placeholder={f.placeholder} value={fCentre[f.key]} onChange={e=>setFCentre(p=>({...p,[f.key]:e.target.value}))}/>
            </div>
          ))}
          <div>
            <label style={S.label}>Statut</label>
            <select style={S.select} value={fCentre.statut} onChange={e=>setFCentre(p=>({...p,statut:e.target.value}))}>
              <option>Actif</option><option>Inactif</option>
            </select>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalCentre(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!fCentre.nom || !fCentre.ville) return;
            if (editCentre) {
              setCentres(p=>p.map(c=>c.id===editCentre.id?{...c,...fCentre}:c));
            } else {
              setCentres(p=>[...p,{ ...fCentre, id:Date.now(), dateCreation:new Date().toISOString().split("T")[0], etudiants:0, enseignants:0, taux:0 }]);
            }
            setModalCentre(false);
          }}>
            <Save size={14}/> {editCentre ? "Modifier" : "Créer le centre"}
          </button>
        </div>
      </Modal>

      {/* MODAL — Admin */}
      <Modal open={modalAdmin} onClose={()=>setModalAdmin(false)} title={editAdmin ? "Modifier l'administrateur" : "Nouvel administrateur"} subtitle="Compte d'administration d'un centre">
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:14 }}>
          {[
            { label:"Nom",       key:"nom",    placeholder:"KOFFI",              col:"auto" },
            { label:"Prénom",    key:"prenom", placeholder:"Anselme",            col:"auto" },
            { label:"Email",     key:"email",  placeholder:"admin@uatm-gasa.bj", col:"1/-1" },
            { label:"Téléphone", key:"tel",    placeholder:"+229 97 XX XX XX",   col:"auto" },
          ].map(f => (
            <div key={f.key} style={{ gridColumn: f.col }}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} placeholder={f.placeholder} value={fAdmin[f.key]} onChange={e=>setFAdmin(p=>({...p,[f.key]:e.target.value}))}/>
            </div>
          ))}
          <div>
            <label style={S.label}>Centre assigné</label>
            <select style={S.select} value={fAdmin.idCentre} onChange={e=>setFAdmin(p=>({...p,idCentre:Number(e.target.value)}))}>
              {centres.map(c=><option key={c.id} value={c.id}>{c.ville}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Statut</label>
            <select style={S.select} value={fAdmin.statut} onChange={e=>setFAdmin(p=>({...p,statut:e.target.value}))}>
              <option>Actif</option><option>Inactif</option>
            </select>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalAdmin(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!fAdmin.nom || !fAdmin.email) return;
            if (editAdmin) {
              setAdmins(p=>p.map(a=>a.id===editAdmin.id?{...a,...fAdmin}:a));
            } else {
              setAdmins(p=>[...p,{ ...fAdmin, id:Date.now(), dernierLogin:"—" }]);
            }
            setModalAdmin(false);
          }}>
            <Save size={14}/> {editAdmin ? "Modifier" : "Créer le compte"}
          </button>
        </div>
      </Modal>

      {/* MODAL — Filière */}
      <Modal open={modalFiliere} onClose={()=>setModalFiliere(false)} title="Nouvelle filière" subtitle="Ajouter une filière à la structure académique">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[
            { label:"Nom de la filière", key:"nom",  placeholder:"Ex: Génie Logiciel" },
            { label:"Code",              key:"code", placeholder:"Ex: GL" },
            { label:"Options (séparées par virgule)", key:"options", placeholder:"Ex: SIL, GTR" },
          ].map(f=>(
            <div key={f.key}>
              <label style={S.label}>{f.label}</label>
              <input style={S.input} placeholder={f.placeholder} value={fFiliere[f.key]} onChange={e=>setFFiliere(p=>({...p,[f.key]:e.target.value}))}/>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10, marginTop:20 }}>
          <button style={S.btnGhost} onClick={()=>setModalFiliere(false)}>Annuler</button>
          <button style={S.btnPrim} onClick={()=>{
            if (!fFiliere.nom || !fFiliere.code) return;
            setFilieres(p=>[...p,{ id:Date.now(), nom:fFiliere.nom, code:fFiliere.code, options:fFiliere.options.split(",").map(s=>s.trim()).filter(Boolean), etudiants:0, actif:true }]);
            setModalFiliere(false);
          }}>
            <Plus size={14}/> Créer la filière
          </button>
        </div>
      </Modal>
    </div>
  );
}