import AppRouter from '@/router/AppRouter';

/**
 * Le composant racine de l'application.
 * Son seul rôle est de rendre le routeur principal.
 * Le layout (Header, Sidebar) sera géré à l'intérieur du routeur
 * pour s'adapter aux différentes pages (publiques, authentifiées).
 */
function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <AppRouter />
    </div>
  );
}

export default App;
