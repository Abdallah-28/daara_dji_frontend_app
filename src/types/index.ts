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

// Vous pouvez ajouter ici d'autres types partagés dans l'application
// Par exemple, pour les étudiants, matières, notes, etc.
