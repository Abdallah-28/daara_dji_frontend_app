import { useLocation, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { UserRole } from '@/types';
import Loader from '@/components/ui/Loader'; // On va bientôt créer ce composant

/**
 * Ce composant est un "garde" pour les routes protégées.
 * Il vérifie si l'utilisateur est authentifié et a le bon rôle.
 *
 * @param {UserRole[]} allowedRoles - La liste des rôles autorisés à accéder à la route.
 */
interface RequireAuthProps {
  allowedRoles: UserRole[];
}

const RequireAuth = ({ allowedRoles }: RequireAuthProps) => {
  const { isAuthenticated, hasRole, isLoading } = useAuth();
  const location = useLocation();

  // Si le contexte est encore en train de vérifier l'authentification, on affiche un loader.
  // C'est crucial pour éviter un flash de la page de login au rechargement.
  if (isLoading) {
    return <Loader />;
  }

  // Si l'utilisateur est authentifié et a le rôle requis, on affiche le contenu de la route.
  // <Outlet /> est un placeholder pour les composants enfants de la route.
  if (isAuthenticated && hasRole(allowedRoles)) {
    return <Outlet />;
  }

  // Si l'utilisateur est authentifié mais n'a PAS le bon rôle,
  // on pourrait le rediriger vers une page "Non autorisé" (403).
  // Pour l'instant, on le déconnecte et le renvoie au login.
  if (isAuthenticated && !hasRole(allowedRoles)) {
    // Note: on pourrait créer une page /unauthorized dédiée ici.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  // Si l'utilisateur n'est pas du tout authentifié,
  // on le redirige vers la page de login.
  // `state={{ from: location }}` permet de le rediriger vers sa page d'origine après connexion.
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default RequireAuth;
