import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Save, X, CheckCircle, AlertCircle, BookOpen, Users, GraduationCap } from 'lucide-react';

// Interfaces pour les données
interface Classe {
  id: number;
  nom: string;
  niveau: string;
  salle: string;
  effectif: number;
  enseignants: string[];
}

interface Matiere {
  id: number;
  nom: string;
  code: string;
  coefficient: number;
  description: string;
  enseignant: string;
}

// L'objet `api` complet fourni par l'utilisateur (avec des corrections de types pour Omit)
const api = {
  getClasses: async (): Promise<Classe[]> => {
    await new Promise(r => setTimeout(r, 500));
    const stored = localStorage.getItem('classes');
    if (stored) return JSON.parse(stored);
    const initial: Classe[] = [
      { id: 1, nom: '6ème A', niveau: '6ème', salle: 'A101', effectif: 28, enseignants: ['Diop A.', 'Sarr M.'] },
      { id: 2, nom: 'Terminale S1', niveau: 'Terminale', salle: 'B205', effectif: 32, enseignants: ['Diop A.'] },
      { id: 3, nom: '3ème B', niveau: '3ème', salle: 'A203', effectif: 25, enseignants: ['Sarr M.'] }
    ];
    localStorage.setItem('classes', JSON.stringify(initial));
    return initial;
  },
  getMatieres: async (): Promise<Matiere[]> => {
    await new Promise(r => setTimeout(r, 500));
    const stored = localStorage.getItem('matieres');
    if (stored) return JSON.parse(stored);
    const initial: Matiere[] = [
      { id: 1, nom: 'Mathématiques', code: 'MATH', coefficient: 4, description: 'Algèbre, géométrie', enseignant: 'Amadou Diop' },
      { id: 2, nom: 'Physique-Chimie', code: 'PC', coefficient: 3, description: 'Sciences physiques', enseignant: 'Amadou Diop' },
      { id: 3, nom: 'Français', code: 'FR', coefficient: 3, description: 'Littérature française', enseignant: 'Mariama Sarr' }
    ];
    localStorage.setItem('matieres', JSON.stringify(initial));
    return initial;
  },
  createClasse: async (d: Omit<Classe, 'id' | 'effectif' | 'enseignants'>): Promise<Classe> => {
    await new Promise(r => setTimeout(r, 600));
    const c: Classe[] = JSON.parse(localStorage.getItem('classes') || '[]');
    const n: Classe = { ...d, id: Date.now(), effectif: 0, enseignants: [] };
    c.push(n);
    localStorage.setItem('classes', JSON.stringify(c));
    return n;
  },
  updateClasse: async (id: number, d: Partial<Omit<Classe, 'id' | 'effectif' | 'enseignants'>>): Promise<Classe> => {
    await new Promise(r => setTimeout(r, 600));
    const c: Classe[] = JSON.parse(localStorage.getItem('classes') || '[]');
    const i = c.findIndex(x => x.id === id);
    if (i !== -1) { c[i] = { ...c[i], ...d } as Classe; localStorage.setItem('classes', JSON.stringify(c)); return c[i]; }
    throw new Error('Classe introuvable');
  },
  deleteClasse: async (id: number): Promise<void> => {
    await new Promise(r => setTimeout(r, 600));
    const c: Classe[] = JSON.parse(localStorage.getItem('classes') || '[]');
    localStorage.setItem('classes', JSON.stringify(c.filter(x => x.id !== id)));
  },
  createMatiere: async (d: Omit<Matiere, 'id'>): Promise<Matiere> => {
    await new Promise(r => setTimeout(r, 600));
    const m: Matiere[] = JSON.parse(localStorage.getItem('matieres') || '[]');
    const n: Matiere = { ...d, id: Date.now() };
    m.push(n);
    localStorage.setItem('matieres', JSON.stringify(m));
    return n;
  },
  updateMatiere: async (id: number, d: Partial<Omit<Matiere, 'id'>>): Promise<Matiere> => {
    await new Promise(r => setTimeout(r, 600));
    const m: Matiere[] = JSON.parse(localStorage.getItem('matieres') || '[]');
    const i = m.findIndex(x => x.id === id);
    if (i !== -1) { m[i] = { ...m[i], ...d } as Matiere; localStorage.setItem('matieres', JSON.stringify(m)); return m[i]; }
    throw new Error('Matière introuvable');
  },
  deleteMatiere: async (id: number): Promise<void> => {
    await new Promise(r => setTimeout(r, 600));
    const m: Matiere[] = JSON.parse(localStorage.getItem('matieres') || '[]');
    localStorage.setItem('matieres', JSON.stringify(m.filter(x => x.id !== id)));
  }
};

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Notification = ({ message, type, onClose }: NotificationProps) => (
  <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 text-white ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
    {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
    <span>{message}</span><button onClick={onClose}><X className="w-4 h-4" /></button>
  </div>
);

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  item: { nom: string } | null;
}

const ConfirmModal = ({ isOpen, onClose, onConfirm, item }: ConfirmModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Confirmer la suppression</h3>
        <p className="text-gray-600 mb-6">Supprimer <strong>{item?.nom}</strong> ? Action irréversible.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border hover:bg-gray-50">Annuler</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-500 text-white">Supprimer</button>
        </div>
      </div>
    </div>
  );
};

interface ClasseFormProps {
  isOpen: boolean;
  onClose: () => void;
  classe: Classe | null;
  onSave: (data: Omit<Classe, 'id' | 'effectif' | 'enseignants'>) => Promise<void>;
}

const ClasseForm = ({ isOpen, onClose, classe, onSave }: ClasseFormProps) => {
  const [f, setF] = useState<Omit<Classe, 'id' | 'effectif' | 'enseignants'>>({ nom: '', niveau: '', salle: '' });
  const [e, setE] = useState<Record<string, string>>({});
  const [l, setL] = useState(false);

  useEffect(() => {
    if (classe) setF({ nom: classe.nom, niveau: classe.niveau, salle: classe.salle });
    else setF({ nom: '', niveau: '', salle: '' });
    setE({});
  }, [classe, isOpen]);

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = ev.target;
    setF(p => ({ ...p, [name]: value }));
    if (e[name]) setE(p => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const err: Record<string, string> = {};
    if (!f.nom.trim()) err.nom = 'Requis';
    if (!f.niveau.trim()) err.niveau = 'Requis';
    if (!f.salle.trim()) err.salle = 'Requis';
    setE(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setL(true);
    try { await onSave(f); onClose(); } finally { setL(false); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full">
        <div className="p-6 border-b flex justify-between" style={{ borderColor: '#FEE2E7' }}>
          <h3 className="text-2xl font-bold" style={{ color: '#191124' }}>{classe ? 'Modifier' : 'Nouvelle'} classe</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom *</label>
            <input name="nom" value={f.nom} onChange={handleChange} placeholder="Ex: 6ème A" className={`w-full px-3 py-2 border rounded-lg ${e.nom ? 'border-red-500' : ''}`} />
            {e.nom && <p className="text-red-500 text-xs mt-1">{e.nom}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Niveau *</label>
            <select name="niveau" value={f.niveau} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${e.niveau ? 'border-red-500' : ''}`}>
              <option value="">Sélectionner</option>
              {['6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Salle *</label>
            <input name="salle" value={f.salle} onChange={handleChange} placeholder="Ex: A101" className={`w-full px-3 py-2 border rounded-lg ${e.salle ? 'border-red-500' : ''}`} />
          </div>
        </div>
        <div className="p-6 border-t flex gap-3 justify-end" style={{ borderColor: '#FEE2E7' }}>
          <button onClick={onClose} className="px-6 py-2 border rounded-lg">Annuler</button>
          <button onClick={handleSubmit} disabled={l} className="px-6 py-2 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Save className="w-4 h-4" />{l ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface MatiereFormProps {
  isOpen: boolean;
  onClose: () => void;
  matiere: Matiere | null;
  onSave: (data: Omit<Matiere, 'id'>) => Promise<void>;
}

const MatiereForm = ({ isOpen, onClose, matiere, onSave }: MatiereFormProps) => {
  const [f, setF] = useState<Omit<Matiere, 'id'>>({ nom: '', code: '', coefficient: 0, description: '', enseignant: '' });
  const [e, setE] = useState<Record<string, string>>({});
  const [l, setL] = useState(false);

  useEffect(() => {
    if (matiere) setF(matiere);
    else setF({ nom: '', code: '', coefficient: 0, description: '', enseignant: '' });
    setE({});
  }, [matiere, isOpen]);

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = ev.target;
    setF(p => ({ ...p, [name]: name === 'coefficient' ? parseFloat(value) || 0 : value }));
    if (e[name]) setE(p => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const err: Record<string, string> = {};
    if (!f.nom.trim()) err.nom = 'Requis';
    if (!f.code.trim()) err.code = 'Requis';
    if (f.coefficient === undefined || f.coefficient < 1 || f.coefficient > 10) err.coefficient = 'Entre 1-10';
    setE(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setL(true);
    try { await onSave(f); onClose(); } finally { setL(false); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full">
        <div className="p-6 border-b flex justify-between" style={{ borderColor: '#FEE2E7' }}>
          <h3 className="text-2xl font-bold" style={{ color: '#191124' }}>{matiere ? 'Modifier' : 'Nouvelle'} matière</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom *</label>
            <input name="nom" value={f.nom} onChange={handleChange} placeholder="Ex: Mathématiques" className={`w-full px-3 py-2 border rounded-lg ${e.nom ? 'border-red-500' : ''}`} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Code *</label>
              <input name="code" value={f.code} onChange={handleChange} placeholder="MATH" className={`w-full px-3 py-2 border rounded-lg ${e.code ? 'border-red-500' : ''}`} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Coefficient *</label>
              <input type="number" name="coefficient" value={f.coefficient} onChange={handleChange} min="1" max="10" className={`w-full px-3 py-2 border rounded-lg ${e.coefficient ? 'border-red-500' : ''}`} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" value={f.description} onChange={handleChange} rows="2" className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Enseignant</label>
            <input name="enseignant" value={f.enseignant} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
        </div>
        <div className="p-6 border-t flex gap-3 justify-end" style={{ borderColor: '#FEE2E7' }}>
          <button onClick={onClose} className="px-6 py-2 border rounded-lg">Annuler</button>
          <button onClick={handleSubmit} disabled={l} className="px-6 py-2 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Save className="w-4 h-4" />{l ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ClassesMatieresPage() { // Renamed from App to ClassesMatieresPage
  const [tab, setTab] = useState('classes');
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showCF, setShowCF] = useState(false);
  const [showMF, setShowMF] = useState(false);
  const [showDel, setShowDel] = useState(false);
  const [sel, setSel] = useState<Classe | Matiere | null>(null); // sel can be Classe or Matiere
  const [notif, setNotif] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    const [c, m] = await Promise.all([api.getClasses(), api.getMatieres()]);
    setClasses(c);
    setMatieres(m);
    setLoading(false);
  };

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotif({ message: msg, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const handleSaveC = async (d: Omit<Classe, 'id' | 'effectif' | 'enseignants'>) => {
    try {
      // Check if sel is a Classe and has an id for update
      if (sel && 'niveau' in sel && sel.id) {
        await api.updateClasse(sel.id, d); notify('Classe modifiée');
      } else { // Create new
        await api.createClasse(d); notify('Classe créée');
      }
      await loadData();
    } catch (e) { notify('Erreur', 'error'); throw e; }
  };

  const handleSaveM = async (d: Omit<Matiere, 'id'>) => {
    try {
      // Check if sel is a Matiere and has an id for update
      if (sel && 'code' in sel && sel.id) {
        await api.updateMatiere(sel.id, d); notify('Matière modifiée');
      } else { // Create new
        await api.createMatiere(d); notify('Matière créée');
      }
      await loadData();
    } catch (e) { notify('Erreur', 'error'); throw e; }
  };

  const handleDel = async () => {
    try {
      if (!sel) return; // Should not happen if delete modal is open

      if (tab === 'classes') {
        await api.deleteClasse(sel.id); notify('Classe supprimée');
      } else {
        await api.deleteMatiere(sel.id); notify('Matière supprimée');
      }
      setShowDel(false);
      await loadData();
    } catch (e) { notify('Erreur', 'error'); }
  };

  const filtC = classes.filter(c => c.nom.toLowerCase().includes(search.toLowerCase()) || c.niveau.toLowerCase().includes(search.toLowerCase()));
  const filtM = matieres.filter(m => m.nom.toLowerCase().includes(search.toLowerCase()) || m.code.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div></div>;

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#f3f4f6' }}>
      {notif && <Notification message={notif.message} type={notif.type} onClose={() => setNotif(null)} />}
      
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold" style={{ color: '#191124' }}>Gestion Académique</h1>

        <div className="flex gap-4">
          <button onClick={() => { setTab('classes'); setSearch(''); }} className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${tab === 'classes' ? 'text-white' : 'bg-white'}`} style={tab === 'classes' ? { backgroundColor: '#191124' } : {}}>
            <Users className="w-5 h-5" />Classes ({classes.length})
          </button>
          <button onClick={() => { setTab('matieres'); setSearch(''); }} className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${tab === 'matieres' ? 'text-white' : 'bg-white'}`} style={tab === 'matieres' ? { backgroundColor: '#191124' } : {}}>
            <BookOpen className="w-5 h-5" />Matières ({matieres.length})
          </button>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..." className="w-full pl-10 pr-4 py-3 border rounded-lg" />
          </div>
          <button onClick={() => { setSel(null); tab === 'classes' ? setShowCF(true) : setShowMF(true); }} className="px-6 py-3 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Plus className="w-5 h-5" />{tab === 'classes' ? 'Nouvelle classe' : 'Nouvelle matière'}
          </button>
        </div>

        {tab === 'classes' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtC.map(c => (
              <div key={c.id} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
                <div className="flex justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: '#191124' }}>{c.nom}</h3>
                    <p className="text-gray-600 text-sm">{c.niveau}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>{c.effectif} élèves</span>
                </div>
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex gap-2"><BookOpen className="w-4 h-4" />Salle: {c.salle}</div>
                  <div className="flex gap-2"><GraduationCap className="w-4 h-4" />{c.enseignants?.length || 0} prof(s)</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSel(c); setShowCF(true); }} className="flex-1 px-3 py-2 rounded-lg text-white text-sm" style={{ backgroundColor: '#191124' }}>Modifier</button>
                  <button onClick={() => { setSel(c); setShowDel(true); }} className="px-3 py-2 rounded-lg border"><Trash2 className="w-4 h-4 text-red-600" /></button>
                </div>
              </div>
            ))}
            {filtC.length === 0 && <div className="col-span-full text-center py-12 text-gray-500">Aucune classe</div>}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead style={{ backgroundColor: '#fef2f4', borderBottom: '2px solid #FEE2E7' }}>
                <tr>
                  <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Nom</th>
                  <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Code</th>
                  <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Coef</th>
                  <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Enseignant</th>
                  <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtM.map(m => (
                  <tr key={m.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium" style={{ color: '#191124' }}>{m.nom}</td>
                    <td className="py-4 px-6"><span className="px-3 py-1 rounded-full text-sm font-mono" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>{m.code}</span></td>
                    <td className="py-4 px-6">{m.coefficient}</td>
                    <td className="py-4 px-6 text-gray-600">{m.enseignant || '-'}</td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <button onClick={() => { setSel(m); setShowMF(true); }} className="p-2 hover:bg-gray-100 rounded-lg"><Edit className="w-4 h-4 text-blue-600" /></button>
                        <button onClick={() => { setSel(m); setShowDel(true); }} className="p-2 hover:bg-gray-100 rounded-lg"><Trash2 className="w-4 h-4 text-red-600" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtM.length === 0 && <div className="text-center py-12 text-gray-500">Aucune matière</div>}
          </div>
        )}
      </div>

      <ClasseForm isOpen={showCF} onClose={() => setShowCF(false)} classe={sel as Classe | null} onSave={handleSaveC} />
      <MatiereForm isOpen={showMF} onClose={() => setShowMF(false)} matiere={sel as Matiere | null} onSave={handleSaveM} />
      <ConfirmModal isOpen={showDel} onClose={() => setShowDel(false)} onConfirm={handleDel} item={sel as { nom: string } | null} />
    </div>
  );
}