import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User, AuthCredentials, UserRole } from '@/types';
import { authApi } from '@/api/auth.api';

// Interface pour le contexte d'authentification
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
}

// Création du contexte avec une valeur par défaut
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Le fournisseur (Provider) du contexte d'authentification.
 * Il enveloppe l'application et gère l'état de connexion.
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Au chargement du composant, on vérifie si un token existe et est valide.
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('jwt_token');
      if (token) {
        try {
          // --- SIMULATION ---
          // Dans une vraie application, on ne se fierait jamais au contenu du token seul.
          // On enverrait le token au backend via un endpoint (ex: /api/auth/profile)
          // pour le valider et récupérer les informations utilisateur à jour.
          // Ici, on simule ce processus en se basant sur le token "fake".
          let email: string;
          if (token.includes('ADMIN')) email = 'admin@dara.com';
          else if (token.includes('TEACHER')) email = 'teacher@dara.com';
          else if (token.includes('STUDENT')) email = 'student@dara.com';
          else throw new Error("Token invalide");

          const userProfile = await authApi.getProfile(email);
          setUser(userProfile);
        } catch (error) {
          console.error("Session invalide ou expirée, déconnexion.", error);
          localStorage.removeItem('jwt_token');
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (credentials: AuthCredentials) => {
    setIsLoading(true); // Set loading to true at the start of login
    try {
      const { token, user } = await authApi.login(credentials);
      localStorage.setItem('jwt_token', token);
      setUser(user);
    } finally {
      setIsLoading(false); // Set loading to false once login attempt is complete
    }
  };

  const logout = () => {
    localStorage.removeItem('jwt_token');
    setUser(null);
  };

  const hasRole = (roles: UserRole[]) => {
    return user ? roles.includes(user.role) : false;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook personnalisé pour utiliser le contexte d'authentification.
 * Assure que le hook est utilisé à l'intérieur d'un AuthProvider.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
