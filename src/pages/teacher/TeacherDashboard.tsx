import React, { useState, useEffect, ElementType } from 'react';
import { Plus, BookOpen, ClipboardList, FileText, Calendar, Edit } from 'lucide-react';
import { useAuth } from '@/auth/AuthContext'; // Importer useAuth
import Loader from '@/components/ui/Loader'; // Importer Loader

// Interfaces pour les données spécifiques à ce dashboard
interface TeacherClasse {
  id: number;
  nom: string;
  niveau: string;
  effectif: number;
  matiere: string;
}

// Portion de l'API mockée nécessaire pour ce dashboard
const mockAPI = {
  getTeacherClasses: async (): Promise<TeacherClasse[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { id: 1, nom: '6ème A', niveau: '6ème', effectif: 28, matiere: 'Mathématiques' },
      { id: 2, nom: 'Terminale S1', niveau: 'Terminale', effectif: 32, matiere: 'Mathématiques' }
    ];
  }
};

interface QuickActionCardProps {
  icon: ElementType;
  title: string;
  desc: string;
}

// Composant utilitaire QuickActionCard
const QuickActionCard = ({ icon: Icon, title, desc }: QuickActionCardProps) => (
  <button className="p-4 rounded-lg border-2 hover:shadow-md transition-all text-left" style={{ borderColor: '#FEE2E7' }}>
    <Icon className="w-8 h-8 mb-2" style={{ color: '#191124' }} />
    <p className="font-semibold mb-1" style={{ color: '#191124' }}>{title}</p>
    <p className="text-sm text-gray-600">{desc}</p>
  </button>
);

/**
 * Page du tableau de bord du professeur, avec le design et la logique extraits de daara-dji-app.tsx.
 * Utilise le hook useAuth pour récupérer les informations de l'utilisateur.
 */
const TeacherDashboard = () => {
  const { user, isLoading: authLoading } = useAuth(); // Récupère l'utilisateur et l'état de chargement de l'auth
  const [classes, setClasses] = useState<TeacherClasse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return; // Ne charge les classes que si l'utilisateur est défini

    const loadData = async () => {
      setLoading(true);
      const classesData = await mockAPI.getTeacherClasses();
      setClasses(classesData);
      setLoading(false);
    };
    loadData();
  }, [user]); // Dépendance à user pour recharger si l'utilisateur change

  if (authLoading || loading) {
    return <Loader />; // Utilise le composant Loader générique
  }

  // Si user est null après le chargement, on pourrait rediriger ou afficher un message d'erreur
  if (!user || user.role !== 'TEACHER') {
    return <div className="text-center p-8 text-red-500">Accès refusé ou utilisateur non professeur.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold" style={{ color: '#191124' }}>Bonjour, {user.prenom}</h2>
        <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
          <Plus className="w-4 h-4" />
          Saisir des notes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(classe => (
          <div key={classe.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold" style={{ color: '#191124' }}>{classe.nom}</h3>
                <p className="text-gray-600 text-sm">{classe.matiere}</p>
              </div>
              <div className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>
                {classe.effectif} élèves
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <BookOpen className="w-4 h-4" />
                Niveau: {classe.niveau}
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: '#191124' }}>
                Voir détails
              </button>
              <button className="px-3 py-2 rounded-lg border text-sm font-medium" style={{ borderColor: '#191124', color: '#191124' }}>
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Actions Rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <QuickActionCard icon={ClipboardList} title="Saisir des notes" desc="Ajouter notes pour une classe" />
          <QuickActionCard icon={FileText} title="Bulletins" desc="Générer les bulletins" />
          <QuickActionCard icon={Calendar} title="Emploi du temps" desc="Consulter planning" />
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;