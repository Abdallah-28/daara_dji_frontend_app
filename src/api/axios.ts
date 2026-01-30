import axios from 'axios';

// URL de base de votre API Spring Boot.
// Il est recommandé de la mettre dans une variable d'environnement.
const API_URL = 'http://localhost:8080/api';

/**
 * Création d'une instance d'Axios.
 * Cela nous permet de définir une configuration globale pour toutes nos requêtes HTTP,
 * comme l'URL de base et les intercepteurs.
 */
const axiosInstance = axios.create({
  baseURL: API_URL,
});

/**
 * Intercepteur de requête Axios.
 * Il s'exécute avant chaque requête envoyée.
 * Son rôle ici est d'ajouter le token JWT à l'en-tête 'Authorization'.
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Récupérer le token depuis le localStorage.
    const token = localStorage.getItem('jwt_token');
    
    // Si le token existe, on l'ajoute aux en-têtes.
    // Le format 'Bearer <token>' est un standard pour l'envoi de tokens JWT.
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // En cas d'erreur lors de la configuration de la requête.
    return Promise.reject(error);
  }
);

export default axiosInstance;
