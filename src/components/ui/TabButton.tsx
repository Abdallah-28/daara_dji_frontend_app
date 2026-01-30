import { ElementType } from 'react'; // ElementType pour les icônes (composant)

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: ElementType; // L'icône est maintenant un composant (ex: Home from lucide-react)
  label: string;
}

/**
 * Un bouton d'onglet utilisé pour la navigation avec un style spécifique.
 * @param active - Indique si l'onglet est actif.
 * @param onClick - Fonction appelée au clic.
 * @param icon - Le composant icône à afficher.
 * @param label - Le texte de l'onglet.
 */
const TabButton = ({ active, onClick, icon: Icon, label }: TabButtonProps) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all ${
      active ? 'text-white' : 'text-gray-600 hover:bg-gray-100'
    }`}
    style={active ? { backgroundColor: '#191124' } : {}}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

export default TabButton;