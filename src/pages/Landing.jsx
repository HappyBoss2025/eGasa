import { useState, useEffect } from "react";
import {
    LogIn, Users, CalendarDays, ClipboardList, BookOpen,
    Bell, CheckCircle2, ShieldCheck, Clock,
    GraduationCap, MessageSquare, BarChart3, FileText,
    ChevronRight, Building2, Star,
} from "lucide-react";

export default function Landing() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  const anim = (delay = 0) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(22px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden",
      fontFamily: "'Outfit', sans-serif",
      display: "flex", flexDirection: "column",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        :root {
          --primary:#1B2B6B; --accent:#C8281E;
          --text:#12111A; --muted:#6B6E8A; --border:rgba(27,43,107,0.12);
          --glass:rgba(255,255,255,0.72); --glass2:rgba(255,255,255,0.88);
        }

        /* ── Scrollbar hidden ── */
        ::-webkit-scrollbar { display:none; }

        .btn-main {
          display:inline-flex; align-items:center; gap:9px;
          padding:13px 28px;
          background:var(--accent); color:#fff;
          border:none; border-radius:10px;
          font-family:'Outfit',sans-serif; font-size:14px; font-weight:700;
          cursor:pointer; letter-spacing:.2px;
          box-shadow:0 4px 20px rgba(200,40,30,.32);
          transition:all .22s ease;
        }
        .btn-main:hover {
          background:#a8201a; transform:translateY(-2px);
          box-shadow:0 10px 32px rgba(200,40,30,.4);
        }

        .glass-card {
          background: var(--glass);
          backdrop-filter: blur(20px) saturate(1.8);
          -webkit-backdrop-filter: blur(20px) saturate(1.8);
          border: 1px solid rgba(255,255,255,0.7);
          box-shadow: 0 8px 32px rgba(27,43,107,0.08), inset 0 1px 0 rgba(255,255,255,0.9);
        }

        .role-card {
          display:flex; align-items:center; gap:10px;
          padding:10px 14px; border-radius:12px; cursor:default;
          transition:all .22s;
        }
        .role-card:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(27,43,107,.14); }

        .module-chip {
          display:flex; align-items:center; gap:8px;
          padding:9px 12px; border-radius:10px;
          transition:all .2s;
        }
        .module-chip:hover { transform:translateY(-1px); }

        .floating-badge {
          position:absolute;
          backdrop-filter:blur(20px) saturate(1.8);
          -webkit-backdrop-filter:blur(20px) saturate(1.8);
          background:rgba(255,255,255,0.88);
          border:1px solid rgba(255,255,255,0.75);
          border-radius:14px; padding:11px 15px;
          display:flex; align-items:center; gap:11px;
          box-shadow:0 10px 36px rgba(27,43,107,.13), inset 0 1px 0 rgba(255,255,255,.9);
          z-index:5;
        }

        .stat-pill {
          display:flex; align-items:center; gap:10px;
          padding:11px 16px; border-radius:12px;
          backdrop-filter:blur(20px) saturate(1.8);
          -webkit-backdrop-filter:blur(20px) saturate(1.8);
          background:rgba(255,255,255,0.82);
          border:1px solid rgba(255,255,255,0.7);
          box-shadow:0 4px 16px rgba(27,43,107,.08);
        }

        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(9px)} }
        @keyframes float3 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-7px) rotate(.8deg)} }
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

        .ticker-wrap { overflow:hidden; }
        .ticker-track {
          display:flex; width:max-content;
          animation:ticker 26s linear infinite;
        }

        .nav-divider { width:1px; height:22px; background:rgba(27,43,107,0.12); }

        .shape { position:absolute; border-radius:50%; pointer-events:none; }
      `}</style>

      {/* ══ BACKGROUND back.jpg ══ */}
      <div style={{
        position:"fixed", inset:0, zIndex:0,
        backgroundImage:"url('/back.jpg')",
        backgroundSize:"cover",
        backgroundPosition:"center",
        backgroundRepeat:"no-repeat",
      }} />
      {/* Voile subtil pour lisibilité — très léger */}
      <div style={{
        position:"fixed", inset:0, zIndex:1,
        background:"linear-gradient(135deg, rgba(245,247,255,0.78) 0%, rgba(235,239,255,0.72) 50%, rgba(245,240,255,0.76) 100%)",
      }} />

      {/* ══ NAVBAR ══ */}
      <nav style={{
        height:"66px", flexShrink:0,
        position:"relative", zIndex:10,
        backdropFilter:"blur(24px) saturate(1.6)",
        WebkitBackdropFilter:"blur(24px) saturate(1.6)",
        background:"rgba(255,255,255,0.78)",
        borderBottom:"1px solid rgba(255,255,255,0.7)",
        boxShadow:"0 1px 0 rgba(27,43,107,0.07), 0 4px 24px rgba(27,43,107,0.05)",
        display:"flex", alignItems:"center",
        justifyContent:"space-between",
        padding:"0 52px",
      }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:"13px" }}>
          <div style={{
            width:42, height:42,
            borderRadius:12,
            background:"linear-gradient(135deg, #1B2B6B 0%, #2E44A8 100%)",
            display:"flex", alignItems:"center", justifyContent:"center",
            boxShadow:"0 4px 14px rgba(27,43,107,.3)",
            overflow:"hidden",
          }}>
            <img src="/logo_uatm.png" alt="Logo" style={{ width:34, height:34, objectFit:"contain" }} />
          </div>
          <div>
            <div style={{
              fontSize:"20px", fontWeight:"800",
              color:"var(--primary)", letterSpacing:"-.5px", lineHeight:1,
              fontFamily:"'Outfit',sans-serif",
            }}>e-GASA</div>
            <div style={{
              fontSize:"9px", fontWeight:"600",
              color:"var(--muted)", letterSpacing:"1.8px",
              textTransform:"uppercase", marginTop:"2px",
            }}>Suivi Académique · UATM</div>
          </div>
        </div>

        {/* Année académique élégante */}
        <div style={{
          display:"flex", alignItems:"center", gap:"10px",
          padding:"8px 20px",
          background:"rgba(27,43,107,0.06)",
          border:"1px solid rgba(27,43,107,0.1)",
          borderRadius:"100px",
        }}>
          <CalendarDays size={13} color="var(--primary)" />
          <span style={{ fontSize:"12px", fontWeight:"600", color:"var(--primary)", letterSpacing:".3px" }}>
            Année académique 2024 – 2025
          </span>
        </div>

        <button className="btn-main">
          <LogIn size={15} />
          Se connecter
          <ChevronRight size={14} />
        </button>
      </nav>

      {/* ══ BODY ══ */}
      <div style={{ flex:1, display:"flex", overflow:"hidden", position:"relative", zIndex:2 }}>

        {/* ─── GAUCHE ─── */}
        <div style={{
          flex:"0 0 50%",
          display:"flex", flexDirection:"column", justifyContent:"center",
          padding:"0 54px",
          position:"relative", zIndex:3,
        }}>

          {/* Pill top */}
          <div style={{
            display:"inline-flex", alignItems:"center", gap:"7px",
            background:"rgba(200,40,30,0.08)",
            border:"1px solid rgba(200,40,30,0.2)",
            borderRadius:"100px", padding:"6px 14px",
            width:"fit-content", marginBottom:"22px",
            ...anim(0.1),
          }}>
            <Star size={11} color="var(--accent)" fill="var(--accent)" />
            <span style={{ fontSize:"11px", fontWeight:"700", color:"var(--accent)", letterSpacing:".4px" }}>
              Plateforme officielle UATM GASA
            </span>
          </div>

          {/* Titre */}
          <h1 style={{
            fontFamily:"'DM Serif Display', serif",
            fontSize:"clamp(36px, 4vw, 54px)",
            fontWeight:"400", color:"var(--text)",
            lineHeight:"1.1", marginBottom:"18px",
            ...anim(0.18),
          }}>
            Le suivi scolaire<br />
            <span style={{ color:"var(--primary)", fontStyle:"italic" }}>intelligent</span> pour<br />
            <span style={{
              background:"var(--accent)", color:"#fff",
              borderRadius:"9px", padding:"2px 14px",
              display:"inline-block", marginTop:"3px",
              boxShadow:"0 4px 16px rgba(200,40,30,.28)",
            }}>l'UATM GASA</span>
          </h1>

          {/* Para */}
          <p style={{
            fontSize:"14.5px", fontWeight:"400", color:"var(--muted)",
            lineHeight:"1.75", maxWidth:"390px", marginBottom:"28px",
            ...anim(0.28),
          }}>
            Présences, emplois du temps, notes et communication parents‑enseignants — tout centralisé, sécurisé, en temps réel.
          </p>

          {/* CTA */}
          <div style={{ marginBottom:"28px", ...anim(0.34) }}>
            <button className="btn-main">
              <LogIn size={16} />
              Accéder à ma session
              <ChevronRight size={15} />
            </button>
          </div>

          {/* Rôles */}
          <div style={{ ...anim(0.42) }}>
            <div style={{
              fontSize:"10px", fontWeight:"700", color:"var(--muted)",
              letterSpacing:"1.8px", textTransform:"uppercase", marginBottom:"10px",
            }}>
              Connexion par profil
            </div>
            <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
              {[
                { label:"Administrateur", c:"#1B2B6B", bg:"rgba(27,43,107,0.08)",  icon:<Building2    size={14} color="#1B2B6B" /> },
                { label:"Surveillant",    c:"#7B4B1A", bg:"rgba(123,75,26,0.08)",  icon:<ShieldCheck  size={14} color="#7B4B1A" /> },
                { label:"Enseignant",     c:"#1A6B3C", bg:"rgba(26,107,60,0.08)",  icon:<GraduationCap size={14} color="#1A6B3C" /> },
                { label:"Parent",         c:"#7B1515", bg:"rgba(123,21,21,0.08)",  icon:<Users        size={14} color="#7B1515" /> },
              ].map(r => (
                <div key={r.label} className="role-card glass-card">
                  <div style={{
                    width:28, height:28, borderRadius:7,
                    background:r.bg,
                    display:"flex", alignItems:"center", justifyContent:"center",
                  }}>{r.icon}</div>
                  <span style={{ fontSize:"12px", fontWeight:"700", color:r.c }}>{r.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Modules grid */}
          <div style={{ marginTop:"20px", ...anim(0.52) }}>
            <div style={{
              fontSize:"10px", fontWeight:"700", color:"var(--muted)",
              letterSpacing:"1.8px", textTransform:"uppercase", marginBottom:"10px",
            }}>
              Modules disponibles
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"7px" }}>
              {[
                { label:"Présences",       icon:<CheckCircle2  size={13} color="#1A6B3C" />, c:"#1A6B3C", bg:"rgba(26,107,60,0.07)" },
                { label:"Emploi du temps", icon:<CalendarDays  size={13} color="#1B2B6B" />, c:"#1B2B6B", bg:"rgba(27,43,107,0.07)" },
                { label:"Notes & Bulletins",icon:<ClipboardList size={13} color="#7B4B1A" />, c:"#7B4B1A", bg:"rgba(123,75,26,0.07)" },
                { label:"Messagerie",      icon:<MessageSquare size={13} color="#7B1515" />, c:"#7B1515", bg:"rgba(123,21,21,0.07)" },
                { label:"Statistiques",    icon:<BarChart3     size={13} color="#1B2B6B" />, c:"#1B2B6B", bg:"rgba(27,43,107,0.07)" },
                { label:"Documents",       icon:<FileText      size={13} color="#6B3C7B" />, c:"#6B3C7B", bg:"rgba(107,60,123,0.07)" },
              ].map(m => (
                <div key={m.label} className="module-chip glass-card">
                  <div style={{
                    width:24, height:24, borderRadius:6,
                    background:m.bg,
                    display:"flex", alignItems:"center", justifyContent:"center",
                  }}>{m.icon}</div>
                  <span style={{ fontSize:"11px", fontWeight:"700", color:m.c }}>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── DROITE ─── */}
        <div style={{ flex:"0 0 50%", position:"relative", overflow:"hidden" }}>

          {/* Cercles déco subtils */}
          <div className="shape" style={{ width:500, height:500, background:"rgba(27,43,107,0.04)", top:-130, right:-130 }} />
          <div className="shape" style={{ width:280, height:280, background:"rgba(200,40,30,0.04)", bottom:0, right:20 }} />

          {/* Photo campus */}
          <div style={{
            position:"absolute",
            top:"50%", left:"50%",
            transform:"translate(-44%, -52%)",
            width:"72%", aspectRatio:"4/3",
            borderRadius:"22px", overflow:"hidden",
            border:"5px solid rgba(255,255,255,0.9)",
            boxShadow:"0 28px 72px rgba(27,43,107,.2), 0 4px 16px rgba(27,43,107,.08)",
            zIndex:2,
            ...anim(0.18),
          }}>
            <img src="/campus.jpg" alt="Campus UATM" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            <div style={{
              position:"absolute", bottom:0, left:0, right:0, height:"42%",
              background:"linear-gradient(to top, rgba(27,43,107,0.65), transparent)",
            }} />
            <div style={{
              position:"absolute", bottom:14, left:16, right:14,
              display:"flex", alignItems:"center", gap:7,
              color:"#fff", fontSize:"12px", fontWeight:"500", opacity:.94,
            }}>
              <Building2 size={13} color="rgba(255,255,255,0.8)" />
              UATM GASA Formation · Cotonou, Bénin
            </div>
          </div>

          {/* Badge 1 — Emploi du temps */}
          <div className="floating-badge" style={{ top:"10%", left:"2%", animation:"float1 3.6s ease-in-out infinite", ...anim(0.55) }}>
            <div style={{ width:38, height:38, borderRadius:10, background:"rgba(27,43,107,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <CalendarDays size={19} color="#1B2B6B" />
            </div>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--text)" }}>Emploi du temps</div>
              <div style={{ fontSize:11, color:"var(--muted)" }}>Semaine · L2 Informatique</div>
            </div>
          </div>

          {/* Badge 2 — Présence */}
          <div className="floating-badge" style={{ bottom:"22%", left:"-2%", animation:"float2 4.1s ease-in-out infinite", ...anim(0.65) }}>
            <div style={{ width:38, height:38, borderRadius:10, background:"rgba(26,107,60,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <CheckCircle2 size={19} color="#1A6B3C" />
            </div>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--text)" }}>Présence validée</div>
              <div style={{ fontSize:11, color:"#1A6B3C", fontWeight:700 }}>88% · Algorithmique</div>
            </div>
          </div>

          {/* Badge 3 — Alerte */}
          <div className="floating-badge" style={{ top:"7%", right:"2%", animation:"float3 3.3s ease-in-out infinite", ...anim(0.6) }}>
            <div style={{ width:38, height:38, borderRadius:10, background:"rgba(200,40,30,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bell size={19} color="var(--accent)" />
            </div>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--text)" }}>Alerte parent</div>
              <div style={{ fontSize:11, color:"var(--accent)", fontWeight:700 }}>1 absence signalée</div>
            </div>
          </div>

          {/* Badge 4 — Bulletin */}
          <div className="floating-badge" style={{ bottom:"7%", right:"1%", animation:"float1 4.4s ease-in-out infinite", ...anim(0.72) }}>
            <div style={{ width:38, height:38, borderRadius:10, background:"rgba(107,60,123,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <FileText size={19} color="#6B3C7B" />
            </div>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--text)" }}>Bulletin disponible</div>
              <div style={{ fontSize:11, color:"#6B3C7B", fontWeight:700 }}>Semestre 1 · 2024–2025</div>
            </div>
          </div>

          {/* Stats verticales */}
          <div style={{
            position:"absolute", top:"50%", right:"1%",
            transform:"translateY(-50%)",
            display:"flex", flexDirection:"column", gap:"8px",
            zIndex:5, ...anim(0.78),
          }}>
            {[
              { num:"9+",   label:"Modules",   icon:<BookOpen    size={14} color="#1B2B6B" />, bg:"rgba(27,43,107,0.08)",  c:"#1B2B6B" },
              { num:"4",    label:"Profils",   icon:<Users       size={14} color="#7B1515" />, bg:"rgba(123,21,21,0.08)",  c:"#7B1515" },
              { num:"24/7", label:"En ligne",  icon:<Clock       size={14} color="#1A6B3C" />, bg:"rgba(26,107,60,0.08)",  c:"#1A6B3C" },
              { num:"100%", label:"Sécurisé",  icon:<ShieldCheck size={14} color="#7B4B1A" />, bg:"rgba(123,75,26,0.08)",  c:"#7B4B1A" },
            ].map(s => (
              <div key={s.label} className="stat-pill">
                <div style={{ width:30, height:30, borderRadius:8, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize:"16px", fontWeight:"800", color:s.c, lineHeight:1 }}>{s.num}</div>
                  <div style={{ fontSize:"9px", fontWeight:"600", color:s.c, opacity:.6, letterSpacing:"1px", textTransform:"uppercase", marginTop:1 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ BOTTOM TICKER ══ */}
      <div style={{
        height:"40px", flexShrink:0, zIndex:10,
        background:"rgba(27,43,107,0.92)",
        backdropFilter:"blur(12px)",
        WebkitBackdropFilter:"blur(12px)",
        display:"flex", alignItems:"center",
        overflow:"hidden",
        borderTop:"1px solid rgba(255,255,255,0.08)",
      }}>
        <div className="ticker-wrap" style={{ flex:1, overflow:"hidden" }}>
          <div className="ticker-track">
            {[...Array(2)].map((_, r) =>
              ["Structure Académique","Emploi du Temps","Suivi des Présences","Notes & Bulletins","Communication Parentale","Gestion des Élèves","Finances & Frais","Modèles de Documents","Détection de Conflits"].map((m, i) => (
                <span key={`${r}-${i}`} style={{
                  display:"inline-flex", alignItems:"center", gap:"10px",
                  fontSize:"11px", fontWeight:"500",
                  color:"rgba(255,255,255,0.6)",
                  letterSpacing:".6px", whiteSpace:"nowrap",
                  padding:"0 30px",
                }}>
                  <span style={{ width:3, height:3, borderRadius:"50%", background:"rgba(255,255,255,0.3)", display:"inline-block" }} />
                  {m}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
