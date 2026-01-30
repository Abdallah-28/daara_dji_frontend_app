import { useAuth } from '@/auth/AuthContext';
import { LogOut, Menu, X, GraduationCap } from 'lucide-react'; // Import des icônes supplémentaires

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

/**
 * Le Header de l'application, adapté au design de daara-dji-app.tsx.
 * Inclut le titre, les infos utilisateur et le bouton de bascule de la sidebar.
 */
const Header = ({ sidebarOpen, setSidebarOpen }: HeaderProps) => {
  const { user, logout } = useAuth();

  return (
    <header className="text-white shadow-lg sticky top-0 z-50" style={{ backgroundColor: '#191124' }}>
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg">
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8" />
            <h1 className="text-2xl font-bold">DAARA DJI</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm">Bienvenue, {user?.prenom || user?.name || 'Utilisateur'}</span>
          <button onClick={logout} className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
