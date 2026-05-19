import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COMPTES, UTILISATEURS, CENTRES } from "../data/data1";
import { LogIn, Eye, EyeOff, AlertCircle, Building2 } from "lucide-react";

// Redirection selon le rôle (RD2)
const ROLE_ROUTES = {
  superadmin:        "/dashboard/super-admin",
  administrateur:    "/dashboard/admin",
  surveillant:       "/dashboard/surveillant",
  secretaire:        "/dashboard/secretaire",
  enseignant:        "/dashboard/enseignant",
  serviceExamens:    "/dashboard/service-examens",
  responsableClasse: "/dashboard/responsable-classe",
};

const ROLE_LABELS = {
  superadmin:        "Super Administrateur",
  administrateur:    "Administrateur",
  surveillant:       "Surveillant",
  secretaire:        "Secrétaire",
  enseignant:        "Enseignant",
  serviceExamens:    "Service Examens",
  responsableClasse: "Responsable de classe",
};

const ROLE_COLORS = {
  superadmin:        { bg:"#FEF0EF", text:"#C8281E", border:"#FADADB" },
  administrateur:    { bg:"#EEF0FA", text:"#1B2B6B", border:"#C5CBE8" },
  surveillant:       { bg:"#FBF4EE", text:"#7B4B1A", border:"#E8D5BE" },
  secretaire:        { bg:"#F5EEF8", text:"#6B3C7B", border:"#D9C5E4" },
  enseignant:        { bg:"#E8F5EF", text:"#1A6B3C", border:"#B8DFC9" },
  serviceExamens:    { bg:"#EEF0FA", text:"#1B2B6B", border:"#C5CBE8" },
  responsableClasse: { bg:"#FBF4EE", text:"#7B4B1A", border:"#E8D5BE" },
};

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail]           = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [showPwd, setShowPwd]       = useState(false);
  const [erreur, setErreur]         = useState("");
  const [essais, setEssais]         = useState(0); // RD scénario alternatif : max 3 essais
  const [loading, setLoading]       = useState(false);
  const [bloque, setBloque]         = useState(false);

  const handleConnexion = () => {
    if (bloque) return;
    if (!email || !motDePasse) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    setErreur("");

    // Simulation délai réseau
    setTimeout(() => {
      const compte = COMPTES.find(
        c => c.email === email.trim().toLowerCase() && c.motDePasse === motDePasse
      );

      if (!compte) {
        const nouvelEssai = essais + 1;
        setEssais(nouvelEssai);
        setLoading(false);

        // RD scénario alternatif : 3 essais max
        if (nouvelEssai >= 3) {
          setBloque(true);
          setErreur("Compte bloqué après 3 tentatives incorrectes. Contactez l'administration.");
        } else {
          setErreur(`Identifiants incorrects. Tentative ${nouvelEssai}/3.`);
        }
        return;
      }

      // Récupérer les infos utilisateur
      const utilisateur = UTILISATEURS.find(u => u.idUtilisateur === compte.idUtilisateur);
      const centre = compte.idCentre ? CENTRES.find(c => c.idCentre === compte.idCentre) : null;

      // Stocker la session (simulée)
      sessionStorage.setItem("egasa_user", JSON.stringify({
        ...compte,
        nom:    utilisateur?.nom    || "",
        prenom: utilisateur?.prenom || "",
        grade:  utilisateur?.grade  || "",
        centre: centre?.nomCentre   || "Tous les centres",
        idCentre: compte.idCentre,
      }));

      setLoading(false);
      navigate(ROLE_ROUTES[compte.role] || "/");
    }, 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleConnexion();
  };

  return (
    <div style={{
      width:"100vw", height:"100vh",
      display:"flex", overflow:"hidden",
      fontFamily:"'Poppins', sans-serif",
      position:"relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

        .input-field {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid #E8EAF4;
          border-radius: 10px;
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          color: #12111A;
          background: #FAFBFF;
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .input-field:focus {
          border-color: #1B2B6B;
          box-shadow: 0 0 0 3px rgba(27,43,107,0.08);
          background: #fff;
        }
        .input-field::placeholder { color: #A0A3B5; }
        .input-field.error {
          border-color: #C8281E;
          box-shadow: 0 0 0 3px rgba(200,40,30,0.08);
        }

        .btn-login {
          width: 100%;
          padding: 13px;
          background: #1B2B6B;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          transition: all .2s;
          letter-spacing: .2px;
        }
        .btn-login:hover:not(:disabled) {
          background: #162259;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(27,43,107,0.28);
        }
        .btn-login:disabled { opacity:.65; cursor:not-allowed; }

        .demo-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          background: transparent;
          border: 1px solid #E8EAF4;
          border-radius: 9px;
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all .18s;
          text-align: left;
          width: 100%;
        }
        .demo-btn:hover {
          border-color: #1B2B6B;
          background: #F4F6FB;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin .7s linear infinite;
        }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-up { animation: fadeUp .5s ease both; }
      `}</style>

      {/* ── Fond back.jpg ── */}
      <div style={{
        position:"fixed", inset:0, zIndex:0,
        backgroundImage:"url('/back.jpg')",
        backgroundSize:"cover", backgroundPosition:"center",
      }}/>
      <div style={{
        position:"fixed", inset:0, zIndex:1,
        background:"linear-gradient(135deg, rgba(27,43,107,0.88) 0%, rgba(15,25,60,0.92) 100%)",
      }}/>

      {/* ── Gauche : branding ── */}
      <div style={{
        flex:"0 0 50%", position:"relative", zIndex:2,
        display:"flex", flexDirection:"column",
        justifyContent:"center", padding:"60px 64px",
        display: window.innerWidth < 768 ? "none" : "flex",
      }}>
        {/* Logo + nom */}
        <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:48 }} className="fade-up">
          <div style={{ width:54, height:54, borderRadius:14, background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", border:"1px solid rgba(255,255,255,0.2)" }}>
            <img src="/logo_uatm.png" alt="Logo UATM" style={{ width:40, height:40, objectFit:"contain" }} onError={e=>e.target.style.display="none"}/>
          </div>
          <div>
            <div style={{ fontSize:26, fontWeight:800, color:"#fff", letterSpacing:"-.5px" }}>e-GASA</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", letterSpacing:"2px", textTransform:"uppercase" }}>UATM GASA FORMATION</div>
          </div>
        </div>

        {/* Titre */}
        <h1 style={{ fontSize:40, fontWeight:700, color:"#fff", lineHeight:1.15, marginBottom:18, letterSpacing:"-.5px" }} className="fade-up">
          Plateforme de<br/>
          <span style={{ color:"#A8B8FF" }}>Suivi Académique</span><br/>
          et Communication<br/>
          <span style={{ color:"#A8B8FF" }}>Parentale</span>
        </h1>

        <p style={{ fontSize:14, color:"rgba(255,255,255,0.55)", lineHeight:1.75, maxWidth:380, marginBottom:40 }} className="fade-up">
          Gérez les présences, les emplois du temps, les notes et la communication entre parents et enseignants — depuis une seule plateforme sécurisée.
        </p>

        {/* 5 centres */}
        <div className="fade-up">
          <div style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.35)", letterSpacing:"2px", textTransform:"uppercase", marginBottom:12 }}>
            Centres disponibles
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {["Calavi","Porto-Novo","Gbégamey","Agla","Akpakpa"].map(c=>(
              <div key={c} style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:100 }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:"#4ADE80" }}/>
                <span style={{ fontSize:11, fontWeight:500, color:"rgba(255,255,255,0.7)" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rôles */}
        <div style={{ marginTop:32 }} className="fade-up">
          <div style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.35)", letterSpacing:"2px", textTransform:"uppercase", marginBottom:12 }}>
            Profils utilisateurs
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            {Object.entries(ROLE_LABELS).map(([role, label])=>(
              <span key={role} style={{ padding:"4px 12px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:100, fontSize:11, color:"rgba(255,255,255,0.6)", fontWeight:500 }}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Droite : formulaire ── */}
      <div style={{
        flex:1, position:"relative", zIndex:2,
        display:"flex", alignItems:"center", justifyContent:"center",
        padding:"32px 24px",
      }}>
        <div style={{
          width:"100%", maxWidth:420,
          background:"rgba(255,255,255,0.97)",
          borderRadius:20,
          padding:"40px 36px",
          boxShadow:"0 32px 80px rgba(0,0,0,0.35)",
          border:"1px solid rgba(255,255,255,0.6)",
        }} className="fade-up">

          {/* Header */}
          <div style={{ textAlign:"center", marginBottom:32 }}>
            <div style={{ width:52, height:52, borderRadius:14, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
              <LogIn size={24} color="#1B2B6B"/>
            </div>
            <div style={{ fontSize:22, fontWeight:700, color:"#12111A" }}>Connexion</div>
            <div style={{ fontSize:13, color:"#6B6E8A", marginTop:4 }}>Accédez à votre espace personnel</div>
          </div>

          {/* Erreur */}
          {erreur && (
            <div style={{ display:"flex", gap:10, alignItems:"flex-start", padding:"12px 14px", background:"#FEF0EF", border:"1px solid #FADADB", borderRadius:10, marginBottom:20 }}>
              <AlertCircle size={16} color="#C8281E" style={{ flexShrink:0, marginTop:1 }}/>
              <span style={{ fontSize:13, color:"#C8281E", fontWeight:500, lineHeight:1.4 }}>{erreur}</span>
            </div>
          )}

          {/* Champs */}
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:7, display:"block" }}>
              Adresse email
            </label>
            <input
              className={`input-field${erreur ? " error" : ""}`}
              type="email"
              placeholder="votre.nom@uatm-gasa.bj"
              value={email}
              onChange={e => { setEmail(e.target.value); setErreur(""); }}
              onKeyDown={handleKeyDown}
              disabled={bloque}
            />
          </div>

          <div style={{ marginBottom:8 }}>
            <label style={{ fontSize:11, fontWeight:700, color:"#6B6E8A", textTransform:"uppercase", letterSpacing:"1px", marginBottom:7, display:"block" }}>
              Mot de passe
            </label>
            <div style={{ position:"relative" }}>
              <input
                className={`input-field${erreur ? " error" : ""}`}
                type={showPwd ? "text" : "password"}
                placeholder="••••••••"
                value={motDePasse}
                onChange={e => { setMotDePasse(e.target.value); setErreur(""); }}
                onKeyDown={handleKeyDown}
                disabled={bloque}
                style={{ paddingRight:44 }}
              />
              <button
                onClick={() => setShowPwd(!showPwd)}
                style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center" }}
              >
                {showPwd ? <EyeOff size={17} color="#6B6E8A"/> : <Eye size={17} color="#6B6E8A"/>}
              </button>
            </div>
          </div>

          <div style={{ textAlign:"right", marginBottom:24 }}>
            <span style={{ fontSize:12, color:"#1B2B6B", fontWeight:600, cursor:"pointer" }}>
              Mot de passe oublié ?
            </span>
          </div>

          {/* Bouton connexion */}
          <button className="btn-login" onClick={handleConnexion} disabled={loading || bloque}>
            {loading ? <div className="spinner"/> : <><LogIn size={17}/> Se connecter</>}
          </button>

          {/* Séparateur */}
          <div style={{ display:"flex", alignItems:"center", gap:12, margin:"24px 0" }}>
            <div style={{ flex:1, height:1, background:"#E8EAF4" }}/>
            <span style={{ fontSize:11, color:"#A0A3B5", fontWeight:500 }}>Accès rapide démo</span>
            <div style={{ flex:1, height:1, background:"#E8EAF4" }}/>
          </div>

          {/* Comptes démo */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7 }}>
            {[
              { role:"superadmin",     email:"superadmin@uatm-gasa.bj",     pwd:"superadmin123" },
              { role:"administrateur", email:"admin.calavi@uatm-gasa.bj",   pwd:"admin123"      },
              { role:"surveillant",    email:"surv.calavi@uatm-gasa.bj",    pwd:"surv123"       },
              { role:"secretaire",     email:"secr.calavi@uatm-gasa.bj",    pwd:"secr123"       },
              { role:"enseignant",     email:"a.koffi@uatm-gasa.bj",        pwd:"ens123"        },
              { role:"serviceExamens", email:"examens.calavi@uatm-gasa.bj", pwd:"exam123"       },
            ].map(c => {
              const col = ROLE_COLORS[c.role];
              return (
                <button key={c.role} className="demo-btn"
                  onClick={() => { setEmail(c.email); setMotDePasse(c.pwd); setErreur(""); }}
                  style={{ borderColor: col.border }}
                >
                  <div style={{ width:24, height:24, borderRadius:6, background:col.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <span style={{ fontSize:9, fontWeight:800, color:col.text }}>
                      {ROLE_LABELS[c.role].substring(0,2).toUpperCase()}
                    </span>
                  </div>
                  <span style={{ color:col.text, fontWeight:600 }}>{ROLE_LABELS[c.role]}</span>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div style={{ textAlign:"center", marginTop:28, paddingTop:20, borderTop:"1px solid #EEF0F8" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, marginBottom:6 }}>
              <Building2 size={13} color="#A0A3B5"/>
              <span style={{ fontSize:11, color:"#A0A3B5" }}>UATM GASA FORMATION — Bénin</span>
            </div>
            <span style={{ fontSize:11, color:"#C0C3D5" }}>Année académique 2024–2025 · e-GASA v1.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}