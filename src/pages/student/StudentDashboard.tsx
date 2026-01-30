import React, { useState, useEffect } from 'react';
import { Award, BookOpen, FileText, Download, MessageSquare } from 'lucide-react';
import StatCard from '@/components/ui/StatCard'; // Utiliser le StatCard mis à jour
import { useAuth } from '@/auth/AuthContext'; // Importer useAuth
import Loader from '@/components/ui/Loader'; // Importer Loader

// Interfaces pour les données spécifiques à ce dashboard (StudentUser n'est plus une prop, mais sert de guide)
interface StudentUser {
  nom: string;
  prenom: string;
  email: string;
  classe: string;
}

interface StudentNote {
  matiere: string;
  note: number;
  type: string;
  coefficient: number;
  date: string;
}

// Portion de l'API mockée nécessaire pour ce dashboard
const mockAPI = {
  getStudentNotes: async (): Promise<StudentNote[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { matiere: 'Mathématiques', note: 15, type: 'Examen', coefficient: 3, date: '2024-01-15' },
      { matiere: 'Français', note: 14, type: 'Devoir', coefficient: 2, date: '2024-01-18' },
      { matiere: 'Anglais', note: 16, type: 'Examen', coefficient: 2, date: '2024-01-20' },
      { matiere: 'Sciences', note: 13, type: 'Devoir', coefficient: 2, date: '2024-01-22' }
    ];
  },
};

// StudentDashboardProps est supprimé car user vient du contexte

/**
 * Page du tableau de bord de l'étudiant, avec le design et la logique extraits de daara-dji-app.tsx.
 * Utilise le hook useAuth pour récupérer les informations de l'utilisateur.
 */
const StudentDashboard = () => { // Plus de prop user
  const { user, isLoading: authLoading } = useAuth(); // Récupère l'utilisateur et l'état de chargement de l'auth
  const [notes, setNotes] = useState<StudentNote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return; // Ne charge les notes que si l'utilisateur est défini

    const loadData = async () => {
      setLoading(true);
      const notesData = await mockAPI.getStudentNotes();
      setNotes(notesData);
      setLoading(false);
    };
    loadData();
  }, [user]); // Dépendance à user pour recharger si l'utilisateur change

  if (authLoading || loading) {
    return <Loader />; // Utilise le composant Loader générique
  }

  // Si user est null après le chargement, on pourrait rediriger ou afficher un message d'erreur
  if (!user || user.role !== 'STUDENT') {
    // Cela ne devrait normalement pas arriver avec RequireAuth, mais c'est une sécurité
    return <div className="text-center p-8 text-red-500">Accès refusé ou utilisateur non étudiant.</div>;
  }

  const moyenneGenerale = (notes.reduce((acc, n) => acc + (n.note * n.coefficient), 0) / notes.reduce((acc, n) => acc + n.coefficient, 0)).toFixed(2);
  const isMoyenneOk = parseFloat(moyenneGenerale) >= 10;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: '#191124' }}>
            {user.prenom?.[0]}{user.nom?.[0]} {/* Utilisation de l'opérateur de chaînage optionnel */}
          </div>
          <div>
            <h2 className="text-2xl font-bold" style={{ color: '#191124' }}>{user.prenom} {user.nom}</h2>
            <p className="text-gray-600">Classe: {user.classe}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm text-gray-600">Moyenne Générale</p>
            <p className="text-3xl font-bold" style={{ color: isMoyenneOk ? '#10b981' : '#ef4444' }}>
              {moyenneGenerale}/20
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={Award} title="Moyenne" value={moyenneGenerale + "/20"} color={isMoyenneOk ? '#10b981' : '#ef4444'} />
        <StatCard icon={BookOpen} title="Matières" value={notes.length} color="#191124" />
        <StatCard icon={FileText} title="Bulletins" value="3" color="#191124" />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold" style={{ color: '#191124' }}>Mes Notes</h3>
          <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Download className="w-4 h-4" />
            Télécharger bulletin
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2" style={{ borderColor: '#FEE2E7' }}>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Matière</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Note</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Type</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Coefficient</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((note, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium" style={{ color: '#191124' }}>{note.matiere}</td>
                  <td className="py-3 px-4">
                    <span className={`font-bold ${note.note >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                      {note.note}/20
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{note.type}</td>
                  <td className="py-3 px-4 text-gray-600">{note.coefficient}</td>
                  <td className="py-3 px-4 text-gray-600">{new Date(note.date).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Réclamations</h3>
        <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
          <MessageSquare className="w-4 h-4" />
          Nouvelle réclamation
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;