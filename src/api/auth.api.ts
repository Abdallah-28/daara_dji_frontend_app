import axiosInstance from './axios';
import { AuthCredentials, User } from '@/types'; // Nous définirons ces types plus tard

/**
 * Gère les appels API liés à l'authentification.
 * Note: Pour l'instant, ces fonctions simulent un appel réseau
 * et ne contactent pas de vrai backend.
 */

// Simule une base de données d'utilisateurs pour la démonstration
const FAKE_USERS: { [key: string]: User } = {
  'admin@dara.com': { id: 1, name: 'Admin', email: 'admin@dara.com', role: 'ADMIN' },
  'teacher@dara.com': { id: 2, name: 'Professeur Diallo', email: 'teacher@dara.com', role: 'TEACHER' },
  'student@dara.com': { id: 3, name: 'Nafi Thiam', email: 'student@dara.com', role: 'STUDENT' },
};

export const authApi = {
  /**
   * Tente de se connecter en utilisant les identifiants fournis.
   * Dans une vraie application, cela enverrait une requête POST à /api/auth/login.
   * @param credentials - L'email et le mot de passe de l'utilisateur.
   * @returns Une promesse qui se résout avec les données de l'utilisateur et un token.
   */
  login: async (credentials: AuthCredentials): Promise<{ token: string; user: User }> => {
    console.log(`[API] Tentative de connexion pour: ${credentials.email}`);
    
    // Simulation d'une latence réseau
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = Object.values(FAKE_USERS).find(u => u.email === credentials.email);

    // Simulation d'une erreur d'authentification
    if (!user || credentials.password !== 'password') {
       throw new Error('Identifiants invalides');
    }

    // Simulation d'un token JWT
    const token = `fake-jwt-token-for-${user.role}`;
    console.log(`[API] Connexion réussie pour ${user.name}. Token: ${token}`);
    
    // Dans une vraie application, la réponse viendrait de `axiosInstance.post('/auth/login', credentials)`
    return { token, user };
  },

  /**
   * Récupère les informations de l'utilisateur actuellement authentifié.
   * Utile pour vérifier la validité d'un token au chargement de l'application.
   * Dans une vraie application, cela ferait un GET à /api/auth/me.
   * @returns Une promesse qui se résout avec les données de l'utilisateur.
   */
  getProfile: async (email: string): Promise<User> => {
    console.log(`[API] Récupération du profil pour : ${email}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = FAKE_USERS[email];
    if(!user) throw new Error("Utilisateur non trouvé");
    
    // Dans une vraie application, la réponse viendrait de `axiosInstance.get('/auth/me')`
    return user;
  }
};

// Créons un fichier de types pour partager les structures de données
// Note: Idéalement, ce fichier serait dans un dossier `types/`
// Pour simplifier, je le mets ici en commentaire.
/*
// src/types/index.ts
export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthCredentials {
  email: string;
  password: string;
}
*/
