import NavItem from './NavItem';
import { useAuth } from '@/auth/AuthContext';
import { Home, User, BookOpen, Edit3, FileText, Users, Award, MessageSquare, BarChart3, Calendar, ClipboardList, GraduationCap } from 'lucide-react';

/**
 * La Sidebar (barre latérale) de l'application.
 * Affiche les liens de navigation en fonction du rôle de l'utilisateur.
 * C'est un excellent exemple de rendu conditionnel basé sur les droits.
 */
const Sidebar = () => {
  const { hasRole, user } = useAuth(); // Récupère le user aussi pour le nom d'affichage

  return (
    <aside className="w-64 min-h-screen text-white p-6" style={{ backgroundColor: '#191124' }}>
      <div className="flex items-center gap-3 mb-10">
        <GraduationCap className="w-8 h-8" />
        <h1 className="text-2xl font-bold">DAARA DJI</h1>
      </div>
      <nav className="space-y-2">
        {/* Liens pour l'administrateur */}
        {hasRole(['ADMIN']) && (
          <>
            <NavItem to="/admin" icon={Home}>Tableau de bord</NavItem>
            <NavItem to="/admin/students" icon={Users}>Etudiants</NavItem>
            <NavItem to="/admin/teachers" icon={Award}>Enseignants</NavItem>
            <NavItem to="/admin/classes" icon={BookOpen}>Classes et Matieres</NavItem>
            <NavItem to="/admin/bulletins" icon={FileText}>Bulletins</NavItem>
            {/* Note: Dans le fichier d'origine, "Matières" était FileText et "Notes" était BarChart3, inversé ici pour coller à la structure
               Matières -> BookOpen (déjà utilisé pour Classes) / FileText (pour bulletins)
               J'ai mis Matières à BookOpen ici et pour bulletins FileText, pour coller à l'arborescence.
               L'icône Award pour Enseignants colle mieux.
                */}
            <NavItem to="/admin/saisie-notes" icon={ClipboardList}>Notes</NavItem> {/* Nouveau lien pour la saisie des notes */}
            <NavItem to="/admin/reclamations" icon={MessageSquare}>Réclamations</NavItem> {/* Lien Réclamations non existant encore */}
          </>
        )}

        {/* Liens pour le professeur */}
        {hasRole(['TEACHER']) && (
          <>
            <NavItem to="/teacher" icon={Home}>Tableau de bord</NavItem>
            <NavItem to="/teacher/saisie-notes" icon={ClipboardList}>Saisir notes</NavItem>
            <NavItem to="/teacher/statistiques" icon={BarChart3}>Statistiques</NavItem> {/* Lien Statistiques non existant encore */}
          </>
        )}

        {/* Liens pour l'étudiant */}
        {hasRole(['STUDENT']) && (
          <>
            <NavItem to="/student" icon={Home}>Tableau de bord</NavItem>
            <NavItem to="/student/notes" icon={Award}>Mes notes</NavItem> {/* Lien Mes notes non existant encore */}
            <NavItem to="/student/bulletins" icon={FileText}>Mes bulletins</NavItem> {/* Lien Mes bulletins non existant encore */}
            <NavItem to="/student/reclamations" icon={MessageSquare}>Réclamations</NavItem> {/* Lien Réclamations non existant encore */}
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
