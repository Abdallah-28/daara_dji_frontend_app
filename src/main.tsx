import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext.tsx';

// Le point d'entrée de notre application React.
// On "attache" notre application au `div` avec l'id `root` dans `index.html`.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 
      BrowserRouter active le routing côté client pour notre application.
      Il doit englober tous les composants qui utiliseront le routing.
    */}
    <BrowserRouter>
      {/* 
        AuthProvider rend le contexte d'authentification disponible
        à tous les composants enfants, ce qui leur permet de connaître l'état
        de connexion de l'utilisateur.
      */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
