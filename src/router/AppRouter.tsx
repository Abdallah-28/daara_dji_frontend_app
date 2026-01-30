import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import LoginPage from '@/auth/LoginPage';
import RequireAuth from '@/auth/RequireAuth';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import StudentsPage from '@/pages/admin/StudentsPage';
import TeachersPage from '@/pages/admin/TeachersPage';
import ClassesMatieresPage from '@/pages/admin/ClassesMatieresPage';
import BulletinsPage from '@/pages/admin/BulletinsPage';
import TeacherDashboard from '@/pages/teacher/TeacherDashboard';
import SaisieNotesPage from '@/pages/teacher/SaisieNotesPage';
import StudentDashboard from '@/pages/student/StudentDashboard';
import RoleBasedRedirect from '@/router/RoleBasedRedirect';
import React, { useState } from 'react'; // Import de useState

/**
 * Layout principal pour les utilisateurs connectés.
 * Affiche la Sidebar et le Header, puis le contenu de la page via <Outlet />.
 * Gère l'état d'ouverture/fermeture de la sidebar.
 */
const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // État pour contrôler l'ouverture de la sidebar

  return (
    <div className="flex h-screen" style={{ backgroundColor: '#f3f4f6' }}>
      {/* Sidebar conditionnelle */}
      {sidebarOpen && <Sidebar />} {/* Passez sidebarOpen à Sidebar si nécessaire pour les styles */}
      
      <div className="flex-1 flex flex-col">
        {/* Passe sidebarOpen et setSidebarOpen au Header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

/**
 * Le routeur principal de l'application.
 * Définit toutes les routes publiques et protégées.
 */
const AppRouter = () => {
  return (
    <Routes>
      {/* Route publique pour la page de connexion */}
      <Route path="/login" element={<LoginPage />} />

      {/* Route pour la racine de l'application, gérée par RoleBasedRedirect */}
      <Route path="/" element={<RoleBasedRedirect />} />

      {/* Routes protégées (nécessitent authentification et rôle spécifique) */}
      {/* Elles utilisent le MainLayout pour la structure de l'interface */}
      <Route element={<MainLayout />}>
        {/* Routes pour l'ADMIN */}
        <Route element={<RequireAuth allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<StudentsPage />} />
          <Route path="/admin/teachers" element={<TeachersPage />} />
          <Route path="/admin/classes" element={<ClassesMatieresPage />} />
          <Route path="/admin/bulletins" element={<BulletinsPage />} />
        </Route>

        {/* Routes pour le TEACHER */}
        <Route element={<RequireAuth allowedRoles={['TEACHER']} />}>
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/saisie-notes" element={<SaisieNotesPage />} />
        </Route>
        
        {/* Routes pour le STUDENT */}
        <Route element={<RequireAuth allowedRoles={['STUDENT']} />}>
          <Route path="/student" element={<StudentDashboard />} />
        </Route>
      </Route>
      
      {/* Route catch-all pour les chemins non définis -> redirection vers /login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRouter;
