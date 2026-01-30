import React, { useState, useEffect } from 'react';
import { Menu, X, Users, BookOpen, GraduationCap, FileText, Home, LogOut, Bell, Award, ClipboardList, MessageSquare, BarChart3, Calendar, Edit, Trash2, Eye, Download, Plus, Search, Filter } from 'lucide-react';

// Configuration API - MODIFIE L'URL DE TON BACKEND ICI
const API_BASE_URL = 'http://localhost:8080/api';

// Simulateur d'API pour la démo (remplace par de vrais appels fetch)
const mockAPI = {
  login: async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (email === 'admin@daara.sn' && password === 'admin123') {
      return { token: 'mock-jwt-token', role: 'ADMIN', user: { nom: 'Admin', prenom: 'Principal', email } };
    } else if (email === 'prof@daara.sn' && password === 'prof123') {
      return { token: 'mock-jwt-token', role: 'TEACHER', user: { nom: 'Diop', prenom: 'Amadou', email } };
    } else if (email === 'etudiant@daara.sn' && password === 'etudiant123') {
      return { token: 'mock-jwt-token', role: 'STUDENT', user: { nom: 'Ndiaye', prenom: 'Fatou', email, classe: '6ème A' } };
    }
    throw new Error('Identifiants incorrects');
  },
  
  getAdminStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      totalEtudiants: 487,
      totalClasses: 24,
      totalEnseignants: 45,
      reclamationsEnAttente: 8
    };
  },
  
  getStudents: async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { id: 1, numeroEtudiant: 'ET2024001', nom: 'Ndiaye', prenom: 'Fatou', classe: '6ème A', email: 'fatou.ndiaye@daara.sn', moyenne: 14.5 },
      { id: 2, numeroEtudiant: 'ET2024002', nom: 'Sow', prenom: 'Moussa', classe: 'Terminale S1', email: 'moussa.sow@daara.sn', moyenne: 16.2 },
      { id: 3, numeroEtudiant: 'ET2024003', nom: 'Fall', prenom: 'Aissatou', classe: '3ème B', email: 'aissatou.fall@daara.sn', moyenne: 12.8 }
    ];
  },
  
  getTeachers: async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { id: 1, numeroEmploye: 'ENS001', nom: 'Diop', prenom: 'Amadou', specialite: 'Mathématiques', email: 'amadou.diop@daara.sn', nbClasses: 4 },
      { id: 2, numeroEmploye: 'ENS002', nom: 'Sarr', prenom: 'Mariama', specialite: 'Français', email: 'mariama.sarr@daara.sn', nbClasses: 3 }
    ];
  },
  
  getStudentNotes: async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { matiere: 'Mathématiques', note: 15, type: 'Examen', coefficient: 3, date: '2024-01-15' },
      { matiere: 'Français', note: 14, type: 'Devoir', coefficient: 2, date: '2024-01-18' },
      { matiere: 'Anglais', note: 16, type: 'Examen', coefficient: 2, date: '2024-01-20' },
      { matiere: 'Sciences', note: 13, type: 'Devoir', coefficient: 2, date: '2024-01-22' }
    ];
  },
  
  getTeacherClasses: async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { id: 1, nom: '6ème A', niveau: '6ème', effectif: 28, matiere: 'Mathématiques' },
      { id: 2, nom: 'Terminale S1', niveau: 'Terminale', effectif: 32, matiere: 'Mathématiques' }
    ];
  }
};

// Composant Login
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await mockAPI.login(email, password);
      onLogin(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #191124 0%, #2d1b3d 100%)' }}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#FEE2E7' }}>
            <GraduationCap className="w-8 h-8" style={{ color: '#191124' }} />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: '#191124' }}>DAARA DJI</h1>
          <p className="text-gray-600 mt-2">Gestion Scolaire</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
              style={{ focusRingColor: '#FEE2E7' }}
              placeholder="votre.email@daara.sn"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 rounded-lg text-white font-medium transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: '#191124' }}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </div>

        <div className="mt-6 p-4 rounded-lg text-xs" style={{ backgroundColor: '#FEE2E7' }}>
          <p className="font-semibold mb-2" style={{ color: '#191124' }}>Comptes de démo :</p>
          <p><strong>Admin:</strong> admin@daara.sn / admin123</p>
          <p><strong>Prof:</strong> prof@daara.sn / prof123</p>
          <p><strong>Étudiant:</strong> etudiant@daara.sn / etudiant123</p>
        </div>
      </div>
    </div>
  );
};

// Dashboard Admin
const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [statsData, studentsData, teachersData] = await Promise.all([
        mockAPI.getAdminStats(),
        mockAPI.getStudents(),
        mockAPI.getTeachers()
      ]);
      setStats(statsData);
      setStudents(studentsData);
      setTeachers(teachersData);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold" style={{ color: '#191124' }}>Tableau de Bord Administrateur</h2>
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={Users} title="Étudiants" value={stats.totalEtudiants} color="#191124" />
            <StatCard icon={BookOpen} title="Classes" value={stats.totalClasses} color="#191124" />
            <StatCard icon={GraduationCap} title="Enseignants" value={stats.totalEnseignants} color="#191124" />
            <StatCard icon={Bell} title="Réclamations" value={stats.reclamationsEnAttente} color="#FEE2E7" alert />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Étudiants Récents</h3>
              <div className="space-y-3">
                {students.slice(0, 5).map(student => (
                  <div key={student.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="font-semibold" style={{ color: '#191124' }}>{student.prenom} {student.nom}</p>
                      <p className="text-sm text-gray-600">{student.classe} • Moy: {student.moyenne}/20</p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-gray-100">
                      <Eye className="w-4 h-4" style={{ color: '#191124' }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Enseignants</h3>
              <div className="space-y-3">
                {teachers.map(teacher => (
                  <div key={teacher.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="font-semibold" style={{ color: '#191124' }}>{teacher.prenom} {teacher.nom}</p>
                      <p className="text-sm text-gray-600">{teacher.specialite} • {teacher.nbClasses} classes</p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-gray-100">
                      <Edit className="w-4 h-4" style={{ color: '#191124' }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      <div className="flex gap-4 mt-6">
        <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={Home} label="Vue d'ensemble" />
        <TabButton active={activeTab === 'students'} onClick={() => setActiveTab('students')} icon={Users} label="Étudiants" />
        <TabButton active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')} icon={GraduationCap} label="Enseignants" />
        <TabButton active={activeTab === 'classes'} onClick={() => setActiveTab('classes')} icon={BookOpen} label="Classes" />
      </div>
    </div>
  );
};

// Dashboard Professeur
const TeacherDashboard = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const classesData = await mockAPI.getTeacherClasses();
      setClasses(classesData);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold" style={{ color: '#191124' }}>Mes Classes</h2>
        <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
          <Plus className="w-4 h-4" />
          Saisir des notes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(classe => (
          <div key={classe.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold" style={{ color: '#191124' }}>{classe.nom}</h3>
                <p className="text-gray-600 text-sm">{classe.matiere}</p>
              </div>
              <div className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>
                {classe.effectif} élèves
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <BookOpen className="w-4 h-4" />
                Niveau: {classe.niveau}
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: '#191124' }}>
                Voir détails
              </button>
              <button className="px-3 py-2 rounded-lg border text-sm font-medium" style={{ borderColor: '#191124', color: '#191124' }}>
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Actions Rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <QuickActionCard icon={ClipboardList} title="Saisir des notes" desc="Ajouter notes pour une classe" />
          <QuickActionCard icon={FileText} title="Bulletins" desc="Générer les bulletins" />
          <QuickActionCard icon={Calendar} title="Emploi du temps" desc="Consulter planning" />
        </div>
      </div>
    </div>
  );
};

// Espace Étudiant
const StudentDashboard = ({ user }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const notesData = await mockAPI.getStudentNotes();
      setNotes(notesData);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div></div>;
  }

  const moyenneGenerale = (notes.reduce((acc, n) => acc + (n.note * n.coefficient), 0) / notes.reduce((acc, n) => acc + n.coefficient, 0)).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: '#191124' }}>
            {user.prenom[0]}{user.nom[0]}
          </div>
          <div>
            <h2 className="text-2xl font-bold" style={{ color: '#191124' }}>{user.prenom} {user.nom}</h2>
            <p className="text-gray-600">Classe: {user.classe}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm text-gray-600">Moyenne Générale</p>
            <p className="text-3xl font-bold" style={{ color: moyenneGenerale >= 10 ? '#10b981' : '#ef4444' }}>
              {moyenneGenerale}/20
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={Award} title="Moyenne" value={moyenneGenerale + "/20"} color={moyenneGenerale >= 10 ? '#10b981' : '#ef4444'} />
        <StatCard icon={BookOpen} title="Matières" value={notes.length} color="#191124" />
        <StatCard icon={FileText} title="Bulletins" value="3" color="#191124" />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold" style={{ color: '#191124' }}>Mes Notes</h3>
          <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Download className="w-4 h-4" />
            Télécharger bulletin
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2" style={{ borderColor: '#FEE2E7' }}>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Matière</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Note</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Type</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Coefficient</th>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: '#191124' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((note, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium" style={{ color: '#191124' }}>{note.matiere}</td>
                  <td className="py-3 px-4">
                    <span className={`font-bold ${note.note >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                      {note.note}/20
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{note.type}</td>
                  <td className="py-3 px-4 text-gray-600">{note.coefficient}</td>
                  <td className="py-3 px-4 text-gray-600">{new Date(note.date).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Réclamations</h3>
        <button className="px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
          <MessageSquare className="w-4 h-4" />
          Nouvelle réclamation
        </button>
      </div>
    </div>
  );
};

// Composants utilitaires
const StatCard = ({ icon: Icon, title, value, color, alert }) => (
  <div className="bg-white rounded-xl shadow-md p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 text-sm mb-1">{title}</p>
        <p className="text-3xl font-bold" style={{ color }}>{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${alert ? 'animate-pulse' : ''}`} style={{ backgroundColor: alert ? '#fee2e2' : '#FEE2E7' }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
    </div>
  </div>
);

const TabButton = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all ${
      active ? 'text-white' : 'text-gray-600 hover:bg-gray-100'
    }`}
    style={active ? { backgroundColor: '#191124' } : {}}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

const QuickActionCard = ({ icon: Icon, title, desc }) => (
  <button className="p-4 rounded-lg border-2 hover:shadow-md transition-all text-left" style={{ borderColor: '#FEE2E7' }}>
    <Icon className="w-8 h-8 mb-2" style={{ color: '#191124' }} />
    <p className="font-semibold mb-1" style={{ color: '#191124' }}>{title}</p>
    <p className="text-sm text-gray-600">{desc}</p>
  </button>
);

// App principale
const App = () => {
  const [auth, setAuth] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogin = (authData) => {
    setAuth(authData);
  };

  const handleLogout = () => {
    setAuth(null);
  };

  if (!auth) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f3f4f6' }}>
      {/* Header */}
      <header className="text-white shadow-lg sticky top-0 z-50" style={{ backgroundColor: '#191124' }}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8" />
              <h1 className="text-2xl font-bold">DAARA DJI</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Bienvenue, {auth.user.prenom}</span>
            <button onClick={handleLogout} className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 min-h-screen text-white p-6" style={{ backgroundColor: '#191124' }}>
            <nav className="space-y-2">
              <NavItem icon={Home} label="Tableau de bord" />
              {auth.role === 'ADMIN' && (
                <>
                  <NavItem icon={Users} label="Étudiants" />
                  <NavItem icon={GraduationCap} label="Enseignants" />
                  <NavItem icon={BookOpen} label="Classes" />
                  <NavItem icon={FileText} label="Matières" />
                  <NavItem icon={BarChart3} label="Notes" />
                  <NavItem icon={Award} label="Bulletins" />
                  <NavItem icon={MessageSquare} label="Réclamations" />
                </>
              )}
              {auth.role === 'TEACHER' && (
                <>
                  <NavItem icon={BookOpen} label="Mes classes" />
                  <NavItem icon={ClipboardList} label="Saisir notes" />
                  <NavItem icon={BarChart3} label="Statistiques" />
                </>
              )}
              {auth.role === 'STUDENT' && (
                <>
                  <NavItem icon={Award} label="Mes notes" />
                  <NavItem icon={FileText} label="Mes bulletins" />
                  <NavItem icon={MessageSquare} label="Réclamations" />
                </>
              )}
            </nav>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 p-8">
          {auth.role === 'ADMIN' && <AdminDashboard />}
          {auth.role === 'TEACHER' && <TeacherDashboard />}
          {auth.role === 'STUDENT' && <StudentDashboard user={auth.user} />}
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon: Icon, label }) => (
  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors text-left">
    <Icon className="w-5 h-5" />
    <span>{label}</span>
  </button>
);

export default App;