import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth/AuthContext';
import Loader from '@/components/ui/Loader';

/**
 * Composant de redirection basé sur le rôle de l'utilisateur.
 * Utilisé pour rediriger l'utilisateur vers son tableau de bord approprié
 * après la connexion ou lors de l'accès à la racine de l'application.
 */
const RoleBasedRedirect = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) {
      return; // Attendre que l'état d'authentification soit déterminé
    }

    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    // Rediriger en fonction du rôle
    if (user?.role === 'ADMIN') {
      navigate('/admin', { replace: true });
    } else if (user?.role === 'TEACHER') {
      navigate('/teacher', { replace: true });
    } else if (user?.role === 'STUDENT') {
      navigate('/student', { replace: true });
    } else {
      // Si le rôle est inconnu ou non géré, déconnecter et rediriger vers la page de login
      // ou vers une page d'erreur spécifique.
      console.error("Rôle utilisateur inconnu, déconnexion.");
      // logout(); // On pourrait appeler logout ici si on voulait explicitement déconnecter
      navigate('/login', { replace: true });
    }
  }, [isLoading, isAuthenticated, user, navigate]);

  // Pendant le chargement ou la redirection, afficher un loader.
  return <Loader />;
};

export default RoleBasedRedirect;
