import StatCard from '@/components/ui/StatCard';
import { Users, BookOpen, GraduationCap, Bell, Eye, Edit } from 'lucide-react'; // Ajout de GraduationCap et Bell

const AdminDashboard = () => {
  // Mock des stats pour l'AdminDashboard
  const stats = {
    totalEtudiants: 487,
    totalClasses: 24,
    totalEnseignants: 45,
    reclamationsEnAttente: 8
  };
  const students = [
    { id: 1, prenom: 'Fatou', nom: 'Ndiaye', classe: '6ème A', moyenne: 14.5 },
    { id: 2, prenom: 'Moussa', nom: 'Sow', classe: 'Terminale S1', moyenne: 16.2 },
    { id: 3, prenom: 'Aissatou', nom: 'Fall', classe: '3ème B', moyenne: 12.8 }
  ];
  const teachers = [
    { id: 1, prenom: 'Amadou', nom: 'Diop', specialite: 'Mathématiques', nbClasses: 4 },
    { id: 2, prenom: 'Mariama', nom: 'Sarr', specialite: 'Français', nbClasses: 3 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold" style={{ color: '#191124' }}>Tableau de Bord Administrateur</h2>
      </div>

      <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon={Users} title="Etudiants" value={stats.totalEtudiants} color="#191124" />
          <StatCard icon={BookOpen} title="Classes" value={stats.totalClasses} color="#191124" />
          <StatCard icon={GraduationCap} title="Enseignants" value={stats.totalEnseignants} color="#191124" />
          <StatCard icon={Bell} title="Réclamations" value={stats.reclamationsEnAttente} color="#191124" alert={true} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Etudiants Recents</h3>
            <div className="space-y-3">
              {students.slice(0, 5).map(student => (
                <div key={student.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold" style={{ color: '#191124' }}>{student.prenom} {student.nom}</p>
                    <p className="text-sm text-gray-600">{student.classe} • Moy: {student.moyenne}/20</p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-gray-100">
                    <Eye className="w-4 h-4" style={{ color: '#191124' }} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Enseignants</h3>
            <div className="space-y-3">
              {teachers.map(teacher => (
                <div key={teacher.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold" style={{ color: '#191124' }}>{teacher.prenom} {teacher.nom}</p>
                    <p className="text-sm text-gray-600">{teacher.specialite} • {teacher.nbClasses} classes</p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-gray-100">
                    <Edit className="w-4 h-4" style={{ color: '#191124' }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default AdminDashboard;
