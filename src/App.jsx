import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import SuperAdmin from "./pages/Superadmin";
import Admin from "./pages/admin";
import Surveillant from "./pages/Surveillant";
import Secretaire from "./pages/Secretaire";
import DashboardParent from "./pages/DashboardParent";

// Page propre pour les routes pas encore développées
const EnCours = ({ titre }) => {
  const navigate = useNavigate();
  const session  = JSON.parse(sessionStorage.getItem("egasa_user") || "{}");
  return (
    <div style={{
      width:"100vw", height:"100vh",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      fontFamily:"'Poppins',sans-serif",
      background:"#F4F6FB", gap:20,
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');`}</style>
      <div style={{ width:64, height:64, borderRadius:18, background:"#EEF0FA", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="#1B2B6B" strokeWidth="2.5"/>
          <path d="M16 9v7l4 4" stroke="#1B2B6B" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:22, fontWeight:800, color:"#1B2B6B", marginBottom:6 }}>{titre}</div>
        <div style={{ fontSize:14, color:"#6B6E8A", marginBottom:4 }}>Ce dashboard est en cours de développement.</div>
        {session.nom && (
          <div style={{ fontSize:13, color:"#A0A3B5" }}>
            Connecté en tant que <strong style={{ color:"#1B2B6B" }}>{session.nom} {session.prenom}</strong> · {session.centre}
          </div>
        )}
      </div>
      <button onClick={() => navigate("/login")} style={{
        padding:"10px 28px", background:"#1B2B6B", color:"#fff",
        border:"none", borderRadius:50,
        fontFamily:"'Poppins',sans-serif", fontSize:13, fontWeight:600,
        cursor:"pointer", boxShadow:"0 4px 16px rgba(27,43,107,0.2)",
      }}>
        ← Retour à la connexion
      </button>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages publiques */}
        <Route path="/"      element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboards développés */}
        <Route path="/dashboard/super-admin"        element={<SuperAdmin />} />
        <Route path="/dashboard/admin"              element={<Admin />} />
        <Route path="/dashboard/surveillant"        element={<Surveillant />} />
        <Route path="/dashboard/secretaire"         element={<Secretaire />} />
        <Route path="/dashboard/parent"             element={<DashboardParent />} />

        {/* Dashboards à venir */}
        <Route path="/dashboard/enseignant"         element={<EnCours titre="Dashboard Enseignant" />} />
        <Route path="/dashboard/service-examens"    element={<EnCours titre="Dashboard Service Examens" />} />
        <Route path="/dashboard/responsable-classe" element={<EnCours titre="Dashboard Responsable de Classe" />} />
      </Routes>
    </BrowserRouter>
  );
}