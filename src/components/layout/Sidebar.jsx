import { LayoutDashboard, Calendar, GraduationCap, UserCheck, LogOut } from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Tableau de bord' },
    { id: 'planning', icon: <Calendar size={20} />, label: 'Emploi du temps' },
    { id: 'notes', icon: <GraduationCap size={20} />, label: 'Notes' },
    { id: 'presence', icon: <UserCheck size={20} />, label: 'Présences' },
  ];

  return (
    <div className="w-64 bg-[#001F3F] min-h-screen p-6 text-white flex flex-col">
      <div className="mb-10 flex items-center gap-3">
        <div className="w-8 h-8 bg-[#FF8C00] rounded-lg flex items-center justify-center font-bold">e</div>
        <span className="text-xl font-bold">Gasa.</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
              currentPage === item.id ? 'bg-[#FF8C00] text-white' : 'text-slate-400 hover:bg-white/5'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <button className="mt-auto flex items-center gap-4 p-3 text-slate-400 hover:text-red-400 transition-colors">
        <LogOut size={20} />
        <span className="font-medium">Déconnexion</span>
      </button>
    </div>
  );
};

export default Sidebar;