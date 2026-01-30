import { NavLink } from 'react-router-dom';
import { ElementType, ReactNode } from 'react'; // Import ElementType et ReactNode

interface NavItemProps {
  to: string;
  icon: ElementType; // L'icône est maintenant un composant (ex: Home de lucide-react)
  children: ReactNode;
}

/**
 * Un élément de navigation pour la Sidebar.
 * Utilise NavLink de react-router-dom pour gérer automatiquement le style de l'élément actif.
 * L'icône est maintenant passée comme un composant React.
 */
const NavItem = ({ to, icon: Icon, children }: NavItemProps) => { // Renomme icon en Icon
  const activeClassName = "bg-indigo-700 text-white";
  const inactiveClassName = "text-indigo-100 hover:bg-indigo-500 hover:text-white";

  return (
    <li>
      <NavLink
        to={to}
        // La fonction dans `className` permet de déterminer dynamiquement les classes
        // en fonction de l'état `isActive` fourni par NavLink.
        className={({ isActive }) => 
          `flex items-center p-2 space-x-3 rounded-md transition-colors duration-200 ${isActive ? activeClassName : inactiveClassName}`
        }
      >
        <Icon className="w-5 h-5" /> {/* Rendu de l'icône comme un composant */}
        <span className="font-medium">{children}</span>
      </NavLink>
    </li>
  );
};

export default NavItem;
