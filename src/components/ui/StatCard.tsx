import { ElementType } from 'react'; // ElementType pour les icônes (composant)

interface StatCardProps {
  icon: ElementType; // L'icône est maintenant un composant (ex: Users from lucide-react)
  title: string;
  value: string | number;
  color: string; // La couleur est une string pour permettre des hex ou des classes Tailwind
  alert?: boolean; // Optionnel pour l'effet d'alerte
}

/**
 * Une carte pour afficher une statistique clé sur un tableau de bord.
 * Utilise les styles spécifiques fournis par l'utilisateur.
 * @param icon - Le composant icône à afficher (ex: Users).
 * @param title - Le titre de la statistique.
 * @param value - La valeur de la statistique.
 * @param color - La couleur du texte de la valeur et de l'icône (peut être une classe Tailwind ou une valeur hex).
 * @param alert - Si vrai, ajoute un effet d'alerte visuelle.
 */
const StatCard = ({ icon: Icon, title, value, color, alert }: StatCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">{title}</p>
          <p className="text-3xl font-bold" style={{ color }}>{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${alert ? 'animate-pulse' : ''}`} style={{ backgroundColor: alert ? '#fee2e2' : '#FEE2E7' }}>
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;