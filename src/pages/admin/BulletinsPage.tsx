import React, { useState, useEffect } from 'react';
import { FileText, Download, Eye, Search, Filter, Award, TrendingUp, Users, Calendar, BookOpen, CheckCircle, AlertCircle, X, Printer } from 'lucide-react';

// Interfaces pour les données spécifiques à cette page
interface Classe {
  id: number;
  nom: string;
  niveau: string;
}

interface Student {
  id: number;
  numeroEtudiant: string;
  nom: string;
  prenom: string;
  dateNaissance: string;
}

interface MatiereBulletin {
  id: number;
  nom: string;
  code: string;
  coefficient: number;
  moyenne: number;
  appreciation: string;
}

interface BulletinData {
  matieres: MatiereBulletin[];
  moyenneGenerale: number;
  totalCoef: number;
  rang: number;
  effectif: number;
  appreciation: string;
  periode: string;
}

interface StudentBulletin {
  id: number;
  studentId: number;
  studentNom: string;
  classe: string;
  periode: string;
  moyenneGenerale: number;
  date: string;
}

// Simulateur API avec localStorage
const api = {
  getClasses: async (): Promise<Classe[]> => {
    await new Promise(r => setTimeout(r, 400));
    // Pour la cohérence, on peut tenter de récupérer les classes de localStorage s'ils ont été créés par ClassesMatieresPage
    const storedClasses = localStorage.getItem('classes');
    if (storedClasses) return JSON.parse(storedClasses).map((c: any) => ({
      id: c.id,
      nom: c.nom,
      niveau: c.niveau
    }));
    return [
      { id: 1, nom: '6ème A', niveau: '6ème' },
      { id: 2, nom: 'Terminale S1', niveau: 'Terminale' },
      { id: 3, nom: '3ème B', niveau: '3ème' }
    ];
  },

  getStudentsByClasse: async (classeId: number): Promise<Student[]> => {
    await new Promise(r => setTimeout(r, 500));
    // Simulation d'étudiants pour chaque classe
    const studentsMap: { [key: number]: Student[] } = {
      1: [
        { id: 1, numeroEtudiant: 'ET2024001', nom: 'Ndiaye', prenom: 'Fatou', dateNaissance: '2010-05-15' },
        { id: 4, numeroEtudiant: 'ET2024004', nom: 'Diallo', prenom: 'Mamadou', dateNaissance: '2009-11-05' },
        { id: 6, numeroEtudiant: 'ET2024006', nom: 'Ba', prenom: 'Awa', dateNaissance: '2010-03-20' }
      ],
      2: [
        { id: 2, numeroEtudiant: 'ET2024002', nom: 'Sow', prenom: 'Moussa', dateNaissance: '2006-08-22' }
      ],
      3: [
        { id: 3, numeroEtudiant: 'ET2024003', nom: 'Fall', prenom: 'Aissatou', dateNaissance: '2008-03-10' }
      ]
    };
    return studentsMap[classeId] || [];
  },

  getMatieres: async () => {
    await new Promise(r => setTimeout(r, 400));
    const storedMatieres = localStorage.getItem('matieres');
    if (storedMatieres) return JSON.parse(storedMatieres).map((m: any) => ({
      id: m.id,
      nom: m.nom,
      code: m.code,
      coefficient: m.coefficient
    }));
    return [
      { id: 1, nom: 'Mathématiques', code: 'MATH', coefficient: 4 },
      { id: 2, nom: 'Physique-Chimie', code: 'PC', coefficient: 3 },
      { id: 3, nom: 'Français', code: 'FR', coefficient: 3 },
      { id: 4, nom: 'Anglais', code: 'ANG', coefficient: 2 },
      { id: 5, nom: 'Histoire-Géo', code: 'HG', coefficient: 2 }
    ];
  },

  getBulletin: async (classeId: number, studentId: number, periode: string): Promise<BulletinData> => {
    await new Promise(r => setTimeout(r, 600));
    
    // Simuler des notes par matière
    const matieres: MatiereBulletin[] = [
      { id: 1, nom: 'Mathématiques', code: 'MATH', coefficient: 4, moyenne: 14.5, appreciation: 'Bon travail, continuez' },
      { id: 2, nom: 'Physique-Chimie', code: 'PC', coefficient: 3, moyenne: 13.0, appreciation: 'Assez bien' },
      { id: 3, nom: 'Français', code: 'FR', coefficient: 3, moyenne: 16.0, appreciation: 'Excellent niveau' },
      { id: 4, nom: 'Anglais', code: 'ANG', coefficient: 2, moyenne: 15.5, appreciation: 'Très bien' },
      { id: 5, nom: 'Histoire-Géo', code: 'HG', coefficient: 2, moyenne: 12.0, appreciation: 'Peut mieux faire' }
    ];

    const totalPoints = matieres.reduce((acc, m) => acc + (m.moyenne * m.coefficient), 0);
    const totalCoef = matieres.reduce((acc, m) => acc + m.coefficient, 0);
    const moyenneGenerale = (totalPoints / totalCoef).toFixed(2);

    return {
      matieres,
      moyenneGenerale: parseFloat(moyenneGenerale),
      totalCoef,
      rang: 2, // Simulation
      effectif: 28, // Simulation
      appreciation: parseFloat(moyenneGenerale) >= 16 ? 'Félicitations, excellent trimestre' : parseFloat(moyenneGenerale) >= 14 ? 'Bon trimestre, continuez' : parseFloat(moyenneGenerale) >= 12 ? 'Travail satisfaisant' : parseFloat(moyenneGenerale) >= 10 ? 'Travail moyen, peut mieux faire' : 'Travail insuffisant, plus d\'efforts nécessaires',
      periode
    };
  }
};

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

// Notification
const Notification = ({ message, type, onClose }: NotificationProps) => (
  <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 text-white ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
    {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
    <span>{message}</span>
    <button onClick={onClose}><X className="w-4 h-4" /></button>
  </div>
);

interface BulletinPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  bulletin: BulletinData | null;
  student: Student | null;
  classe: Classe | null;
}

// Aperçu du bulletin (Modal)
const BulletinPreviewModal = ({ isOpen, onClose, bulletin, student, classe }: BulletinPreviewModalProps) => {
  if (!isOpen || !bulletin || !student || !classe) return null;

  const getMention = (moyenne: number) => {
    if (moyenne >= 16) return { texte: 'Très Bien', couleur: '#10b981' };
    if (moyenne >= 14) return { texte: 'Bien', couleur: '#3b82f6' };
    if (moyenne >= 12) return { texte: 'Assez Bien', couleur: '#f59e0b' };
    if (moyenne >= 10) return { texte: 'Passable', couleur: '#8b5cf6' };
    return { texte: 'Insuffisant', couleur: '#ef4444' };
  };

  const mention = getMention(bulletin.moyenneGenerale);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-8">
        <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: '#FEE2E7' }}>
          <h3 className="text-2xl font-bold" style={{ color: '#191124' }}>Aperçu du Bulletin</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-6 h-6" /></button>
        </div>

        {/* Contenu du bulletin */}
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {/* En-tête */}
          <div className="text-center mb-8 p-6 rounded-lg" style={{ backgroundColor: '#FEE2E7' }}>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#191124' }}>DAARA DJI</h1>
            <p className="text-lg font-semibold" style={{ color: '#191124' }}>Bulletin Scolaire</p>
            <p className="text-gray-600 mt-2">{bulletin.periode}</p>
          </div>

          {/* Informations étudiant */}
          <div className="grid grid-cols-2 gap-6 mb-8 p-6 border-2 rounded-lg" style={{ borderColor: '#191124' }}>
            <div>
              <p className="text-sm text-gray-600 mb-1">Nom et Prénom</p>
              <p className="font-bold text-lg" style={{ color: '#191124' }}>{student.prenom} {student.nom}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">N° Étudiant</p>
              <p className="font-bold text-lg" style={{ color: '#191124' }}>{student.numeroEtudiant}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Classe</p>
              <p className="font-bold text-lg" style={{ color: '#191124' }}>{classe.nom}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Date de naissance</p>
              <p className="font-bold text-lg" style={{ color: '#191124' }}>{new Date(student.dateNaissance).toLocaleDateString('fr-FR')}</p>
            </div>
          </div>

          {/* Tableau des notes */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Résultats par matière</h3>
            <table className="w-full border-2" style={{ borderColor: '#191124' }}>
              <thead style={{ backgroundColor: '#191124', color: 'white' }}>
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Matière</th>
                  <th className="text-center py-3 px-4 font-semibold">Coefficient</th>
                  <th className="text-center py-3 px-4 font-semibold">Moyenne</th>
                  <th className="text-left py-3 px-4 font-semibold">Appréciation</th>
                </tr>
              </thead>
              <tbody>
                {bulletin.matieres.map((m, idx) => (
                  <tr key={m.id} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className="py-3 px-4 font-medium">{m.nom}</td>
                    <td className="py-3 px-4 text-center">{m.coefficient}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-bold ${m.moyenne >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                        {m.moyenne.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{m.appreciation}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot style={{ backgroundColor: '#FEE2E7' }}>
                <tr className="font-bold">
                  <td className="py-4 px-4" style={{ color: '#191124' }}>MOYENNE GÉNÉRALE</td>
                  <td className="py-4 px-4 text-center" style={{ color: '#191124' }}>{bulletin.totalCoef}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-2xl font-bold" style={{ color: mention.couleur }}>
                      {bulletin.moyenneGenerale}
                    </span>
                  </td>
                  <td className="py-4 px-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#FEE2E7' }}>
              <p className="text-sm text-gray-600 mb-1">Rang</p>
              <p className="text-2xl font-bold" style={{ color: '#191124' }}>{bulletin.rang}e / {bulletin.effectif}</p>
            </div>
            <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#FEE2E7' }}>
              <p className="text-sm text-gray-600 mb-1">Mention</p>
              <p className="text-xl font-bold" style={{ color: mention.couleur }}>{mention.texte}</p>
            </div>
            <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#FEE2E7' }}>
              <p className="text-sm text-gray-600 mb-1">Effectif</p>
              <p className="text-2xl font-bold" style={{ color: '#191124' }}>{bulletin.effectif}</p>
            </div>
          </div>

          {/* Appréciation générale */}
          <div className="p-6 border-2 rounded-lg" style={{ borderColor: '#191124' }}>
            <h4 className="font-bold mb-3" style={{ color: '#191124' }}>Appréciation du conseil de classe</h4>
            <p className="text-gray-700">{bulletin.appreciation}</p>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t" style={{ borderColor: '#FEE2E7' }}>
            <div className="text-center">
              <p className="font-semibold mb-8" style={{ color: '#191124' }}>Le Directeur</p>
              <div className="border-t-2 pt-2" style={{ borderColor: '#191124' }}>Signature</div>
            </div>
            <div className="text-center">
              <p className="font-semibold mb-8" style={{ color: '#191124' }}>Le Professeur Principal</p>
              <div className="border-t-2 pt-2" style={{ borderColor: '#191124' }}>Signature</div>
            </div>
            <div className="text-center">
              <p className="font-semibold mb-8" style={{ color: '#191124' }}>Le Tuteur</p>
              <div className="border-t-2 pt-2" style={{ borderColor: '#191124' }}>Signature</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t flex gap-3 justify-end" style={{ borderColor: '#FEE2E7' }}>
          <button onClick={onClose} className="px-6 py-3 rounded-lg border hover:bg-gray-50">Fermer</button>
          <button onClick={() => window.print()} className="px-6 py-3 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Printer className="w-5 h-5" />Imprimer
          </button>
          <button className="px-6 py-3 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#10b981' }}>
            <Download className="w-5 h-5" />Télécharger PDF
          </button>
        </div>
      </div>
    </div>
  );
};

// App principale
export default function BulletinsPage() { // Renamed from App to BulletinsPage
  const [step, setStep] = useState(1);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedClasse, setSelectedClasse] = useState<Classe | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [periode, setPeriode] = useState('1er Trimestre 2024-2025');
  const [bulletin, setBulletin] = useState<BulletinData | null>(null);
  const [loading, setLoading] = useState(false);
  const [notif, setNotif] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [generatedBulletins, setGeneratedBulletins] = useState<StudentBulletin[]>([]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    setLoading(true);
    const c = await api.getClasses();
    setClasses(c);
    setLoading(false);
  };

  const handleClasseSelect = async (classe: Classe) => {
    setSelectedClasse(classe);
    setLoading(true);
    const s = await api.getStudentsByClasse(classe.id);
    setStudents(s);
    setLoading(false);
    setStep(2);
  };

  const handleGenerateBulletin = async (student: Student) => {
    setSelectedStudent(student);
    setLoading(true);
    try {
      if (!selectedClasse) {
        notify('Veuillez sélectionner une classe d\'abord.', 'error');
        setLoading(false);
        return;
      }
      const b = await api.getBulletin(selectedClasse.id, student.id, periode);
      setBulletin(b);
      setShowPreview(true);
      
      // Ajouter au tableau des bulletins générés
      const newBulletin: StudentBulletin = {
        id: Date.now(),
        studentId: student.id,
        studentNom: `${student.prenom} ${student.nom}`,
        classe: selectedClasse.nom,
        periode,
        moyenneGenerale: b.moyenneGenerale,
        date: new Date().toISOString()
      };
      setGeneratedBulletins(prev => [newBulletin, ...prev]);
      
      notify('Bulletin généré avec succès');
    } catch (e) {
      notify('Erreur lors de la génération', 'error');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAllBulletins = async () => {
    if (!selectedClasse) {
      notify('Veuillez sélectionner une classe d\'abord.', 'error');
      return;
    }
    if (!window.confirm(`Générer les bulletins pour tous les élèves de ${selectedClasse.nom} ?`)) return;
    
    setLoading(true);
    let count = 0;
    
    for (const student of students) {
      try {
        const b = await api.getBulletin(selectedClasse.id, student.id, periode);
        const newBulletin: StudentBulletin = {
          id: Date.now() + count, // Add count to ensure unique ID for simulation
          studentId: student.id,
          studentNom: `${student.prenom} ${student.nom}`,
          classe: selectedClasse.nom,
          periode,
          moyenneGenerale: b.moyenneGenerale,
          date: new Date().toISOString()
        };
        setGeneratedBulletins(prev => [newBulletin, ...prev]);
        count++;
      } catch (e) {
        console.error('Erreur pour', student.nom, e);
      }
    }
    
    setLoading(false);
    notify(`${count} bulletin(s) généré(s) avec succès`);
  };

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotif({ message: msg, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const reset = () => {
    setStep(1);
    setSelectedClasse(null);
    setStudents([]);
    setSearchTerm('');
  };

  const filteredStudents = students.filter(s =>
    s.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.numeroEtudiant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && step === 1) { // Only show full screen loader for initial class loading
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#f3f4f6' }}>
      {notif && <Notification message={notif.message} type={notif.type} onClose={() => setNotif(null)} />}
      
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: '#191124' }}>Génération de Bulletins</h1>
            {selectedClasse && <p className="text-gray-600 mt-1">{selectedClasse.nom}</p>}
          </div>
          <div className="flex gap-4">
            {step > 1 && (
              <button onClick={reset} className="px-4 py-2 rounded-lg border hover:bg-gray-50">
                Changer de classe
              </button>
            )}
            <button onClick={() => setStep(3)} className="px-4 py-2 rounded-lg border hover:bg-gray-50 flex items-center gap-2">
              <FileText className="w-5 h-5" />Historique ({generatedBulletins.length})
            </button>
          </div>
        </div>

        {/* Étape 1: Sélection classe */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6" style={{ color: '#191124' }} />
                <h2 className="text-xl font-bold" style={{ color: '#191124' }}>Sélectionner une classe</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {classes.map(c => (
                  <button
                    key={c.id}
                    onClick={() => handleClasseSelect(c)}
                    className="p-6 rounded-lg border-2 hover:shadow-lg transition-all text-left"
                    style={{ borderColor: '#FEE2E7' }}
                  >
                    <p className="font-bold text-xl mb-2" style={{ color: '#191124' }}>{c.nom}</p>
                    <p className="text-gray-600">{c.niveau}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Étape 2: Sélection étudiant et génération */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Configuration */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Période</label>
                  <select value={periode} onChange={(e) => setPeriode(e.target.value)} className="w-full px-4 py-3 border rounded-lg">
                    <option value="1er Trimestre 2024-2025">1er Trimestre 2024-2025</option>
                    <option value="2ème Trimestre 2024-2025">2ème Trimestre 2024-2025</option>
                    <option value="3ème Trimestre 2024-2025">3ème Trimestre 2024-2025</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={handleGenerateAllBulletins} disabled={loading} className="w-full px-6 py-3 rounded-lg text-white font-medium flex items-center justify-center gap-2" style={{ backgroundColor: '#191124' }}>
                    <FileText className="w-5 h-5" />{loading ? 'Génération...' : 'Générer tous les bulletins'}
                  </button>
                </div>
              </div>
            </div>

            {/* Liste des étudiants */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold" style={{ color: '#191124' }}>Liste des étudiants ({students.length})</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Rechercher..." className="pl-10 pr-4 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStudents.map(s => (
                  <div key={s.id} className="p-4 border-2 rounded-lg hover:shadow-md transition-all" style={{ borderColor: '#FEE2E7' }}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-bold text-lg" style={{ color: '#191124' }}>{s.prenom} {s.nom}</p>
                        <p className="text-sm text-gray-600">{s.numeroEtudiant}</p>
                      </div>
                    </div>
                    <button onClick={() => handleGenerateBulletin(s)} disabled={loading} className="w-full px-4 py-2 rounded-lg text-white flex items-center justify-center gap-2" style={{ backgroundColor: '#191124' }}>
                      <FileText className="w-4 h-4" />Générer bulletin
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Étape 3: Historique */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold" style={{ color: '#191124' }}>Bulletins générés ({generatedBulletins.length})</h2>
              <button onClick={() => setStep(selectedClasse ? 2 : 1)} className="px-4 py-2 rounded-lg border hover:bg-gray-50">Retour</button>
            </div>

            {generatedBulletins.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ backgroundColor: '#fef2f4', borderBottom: '2px solid #FEE2E7' }}>
                    <tr>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Étudiant</th>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Classe</th>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Période</th>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Moyenne</th>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Date</th>
                      <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generatedBulletins.map(b => (
                      <tr key={b.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-6 font-medium" style={{ color: '#191124' }}>{b.studentNom}</td>
                        <td className="py-4 px-6">{b.classe}</td>
                        <td className="py-4 px-6 text-gray-600">{b.periode}</td>
                        <td className="py-4 px-6">
                          <span className={`font-bold ${b.moyenneGenerale >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                            {b.moyenneGenerale}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-600">{new Date(b.date).toLocaleDateString('fr-FR')}</td>
                        <td className="py-4 px-6">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="Télécharger"><Download className="w-4 h-4 text-green-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">Aucun bulletin généré</div>
            )}
          </div>
        )}
      </div>

      {/* Modal d'aperçu */}
      <BulletinPreviewModal 
        isOpen={showPreview} 
        onClose={() => setShowPreview(false)} 
        bulletin={bulletin} 
        student={selectedStudent}
        classe={selectedClasse}
      />
    </div>
  );
}