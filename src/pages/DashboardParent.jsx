import { Bell, TrendingUp, AlertCircle, UserCheck } from 'lucide-react';

const DashboardParent = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-[#001F3F]">Bienvenue, Happy</h1>
          <p className="text-slate-500 font-medium">Voici le suivi académique pour l'année 2025-2026.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">
            <Bell size={20} />
          </button>
          <div className="w-12 h-12 bg-[#FF8C00] rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-orange-200">
            H
          </div>
        </div>
      </div>

      {/* Cartes KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<TrendingUp />} label="Moyenne" value="14.50" color="blue" />
        <StatCard icon={<UserCheck />} label="Présence" value="92%" color="green" />
        <StatCard icon={<AlertCircle />} label="Absences" value="02" color="orange" />
      </div>

      {/* Section principale */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-[#001F3F] mb-6">Planning du jour</h2>
          <div className="space-y-4">
            <ScheduleItem time="08:00" subject="Programmation Java" room="Salle 4" teacher="Mr. Samady" active />
            <ScheduleItem time="10:30" subject="Réseaux" room="Amphi A" teacher="Mme. Sounouvou" />
          </div>
        </div>

        <div className="bg-[#001F3F] p-8 rounded-[2rem] text-white shadow-xl shadow-blue-900/20">
          <h2 className="text-xl font-bold mb-6">Dernières Notes</h2>
          <div className="space-y-6">
            <GradeItem subject="Algo" note="16/20" />
            <GradeItem subject="Anglais" note="18/20" />
          </div>
          <button className="w-full mt-8 py-4 bg-[#FF8C00] rounded-2xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/40">
            Détails des notes
          </button>
        </div>
      </div>
    </div>
  );
};

// Petits composants utilitaires (Plus propre)
const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
    <div className={`p-4 rounded-2xl ${color === 'orange' ? 'bg-orange-50 text-orange-500' : color === 'green' ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500'}`}>
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-[#001F3F]">{value}</p>
    </div>
  </div>
);

const ScheduleItem = ({ time, subject, room, teacher, active }) => (
  <div className={`flex items-center gap-6 p-5 rounded-2xl ${active ? 'bg-slate-50 border-l-4 border-[#FF8C00]' : ''}`}>
    <span className="text-sm font-bold text-slate-400">{time}</span>
    <div className="flex-1">
      <h4 className="font-bold text-[#001F3F]">{subject}</h4>
      <p className="text-xs text-slate-400 uppercase">{room} • {teacher}</p>
    </div>
    {active && <span className="px-3 py-1 bg-orange-100 text-[#FF8C00] text-[10px] font-black rounded-lg uppercase">En cours</span>}
  </div>
);

const GradeItem = ({ subject, note }) => (
  <div className="flex justify-between items-center border-b border-white/10 pb-4 last:border-0 last:pb-0">
    <span className="text-blue-100 text-sm">{subject}</span>
    <span className="font-bold text-[#FF8C00]">{note}</span>
  </div>
);

export default DashboardParent;