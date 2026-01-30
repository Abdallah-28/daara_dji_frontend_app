import React, { useState, useEffect } from 'react';
import { UserPlus, Edit, Trash2, Eye, Search, Filter, Save, X, CheckCircle, AlertCircle } from 'lucide-react';

// Interfaces pour les données
interface Student {
  id: number;
  numeroEtudiant: string;
  nom: string;
  prenom: string;
  dateNaissance: string;
  email: string;
  telephone: string;
  adresse: string;
  tuteur: string;
  telephoneTuteur: string;
  classeId: number;
  classe: string;
}

interface Classe {
  id: number;
  nom: string;
  niveau: string;
  effectif: number;
}

// Type pour les données du formulaire, sans l'id et numeroEtudiant générés par l'API
type StudentFormDataType = Omit<Student, 'id' | 'numeroEtudiant'>;

// Simulateur API avec localStorage
const api = {
  getStudents: async (): Promise<Student[]> => {
    await new Promise(r => setTimeout(r, 500));
    const stored = localStorage.getItem('students');
    if (stored) return JSON.parse(stored);
    const initial: Student[] = [
      { id: 1, numeroEtudiant: 'ET2024001', nom: 'Ndiaye', prenom: 'Fatou', dateNaissance: '2010-05-15', email: 'fatou.ndiaye@daara.sn', telephone: '771234567', adresse: 'Dakar, Plateau', tuteur: 'Mme Ndiaye', telephoneTuteur: '775555555', classeId: 1, classe: '6ème A' },
      { id: 2, numeroEtudiant: 'ET2024002', nom: 'Sow', prenom: 'Moussa', dateNaissance: '2006-08-22', email: 'moussa.sow@daara.sn', telephone: '772345678', adresse: 'Dakar, Sacré-Coeur', tuteur: 'M. Sow', telephoneTuteur: '776666666', classeId: 2, classe: 'Terminale S1' }
    ];
    localStorage.setItem('students', JSON.stringify(initial));
    return initial;
  },
  
  getClasses: async (): Promise<Classe[]> => {
    await new Promise(r => setTimeout(r, 300));
    // Réutiliser les classes de l'autre page si elles existent pour la cohérence
    const storedClasses = localStorage.getItem('classes');
    if (storedClasses) return JSON.parse(storedClasses);
    return [
      { id: 1, nom: '6ème A', niveau: '6ème', effectif: 28 },
      { id: 2, nom: 'Terminale S1', niveau: 'Terminale', effectif: 32 },
      { id: 3, nom: '3ème B', niveau: '3ème', effectif: 25 }
    ];
  },
  
  create: async (data: StudentFormDataType): Promise<Student> => {
    await new Promise(r => setTimeout(r, 600));
    const students: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    const newStudent: Student = { ...data, id: Date.now(), numeroEtudiant: `ET2024${String(students.length + 1).padStart(3, '0')}` };
    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    return newStudent;
  },
  
  update: async (id: number, data: Partial<StudentFormDataType>): Promise<Student> => {
    await new Promise(r => setTimeout(r, 600));
    const students: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    const idx = students.findIndex(s => s.id === id);
    if (idx !== -1) {
      students[idx] = { ...students[idx], ...data } as Student;
      localStorage.setItem('students', JSON.stringify(students));
      return students[idx];
    }
    throw new Error('Étudiant introuvable');
  },
  
  delete: async (id: number): Promise<void> => {
    await new Promise(r => setTimeout(r, 600));
    const students: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    localStorage.setItem('students', JSON.stringify(students.filter(s => s.id !== id)));
  }
};

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

// Notification
const Notification = ({ message, type, onClose }: NotificationProps) => (
  <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 text-white animate-slide-in ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
    {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
    <span>{message}</span>
    <button onClick={onClose}><X className="w-4 h-4" /></button>
  </div>
);

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  student: Student | null;
}

// Modal de confirmation
const ConfirmModal = ({ isOpen, onClose, onConfirm, student }: ConfirmModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: '#191124' }}>Confirmer la suppression</h3>
        <p className="text-gray-600 mb-6">Voulez-vous vraiment supprimer <strong>{student?.prenom} {student?.nom}</strong> ? Cette action est irréversible.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border hover:bg-gray-50">Annuler</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Supprimer</button>
        </div>
      </div>
    </div>
  );
};

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  classes: Classe[];
  onSave: (data: StudentFormDataType) => Promise<void>;
}

// Formulaire Modal
const FormModal = ({ isOpen, onClose, student, classes, onSave }: FormModalProps) => {
  const [form, setForm] = useState<StudentFormDataType>({ nom: '', prenom: '', dateNaissance: '', email: '', telephone: '', adresse: '', tuteur: '', telephoneTuteur: '', classeId: 0, classe: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) setForm(student);
    else setForm({ nom: '', prenom: '', dateNaissance: '', email: '', telephone: '', adresse: '', tuteur: '', telephoneTuteur: '', classeId: 0, classe: '' });
    setErrors({});
  }, [student, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
    if (name === 'classeId') {
      const c = classes.find(cl => cl.id === parseInt(value));
      setForm(p => ({ ...p, classe: c?.nom || '', classeId: parseInt(value) }));
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nom.trim()) e.nom = 'Requis';
    if (!form.prenom.trim()) e.prenom = 'Requis';
    if (!form.dateNaissance) e.dateNaissance = 'Requis';
    if (!form.email.trim() || !/^[^S@]+@[^S@]+\.[^S@]+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.telephone.trim()) e.telephone = 'Requis';
    if (!form.tuteur.trim()) e.tuteur = 'Requis';
    if (!form.telephoneTuteur.trim()) e.telephoneTuteur = 'Requis';
    if (!form.classeId) e.classeId = 'Requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full my-8">
        <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: '#FEE2E7' }}>
          <h3 className="text-2xl font-bold" style={{ color: '#191124' }}>{student ? 'Modifier' : 'Nouvel'} étudiant</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="p-6 max-h-[70vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2"><h4 className="font-semibold text-lg mb-3" style={{ color: '#191124' }}>Informations personnelles</h4></div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Nom *</label>
            <input name="nom" value={form.nom} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.nom ? 'border-red-500' : ''}`} />
            {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Prénom *</label>
            <input name="prenom" value={form.prenom} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.prenom ? 'border-red-500' : ''}`} />
            {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Date naissance *</label>
            <input type="date" name="dateNaissance" value={form.dateNaissance} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.dateNaissance ? 'border-red-500' : ''}`} />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.email ? 'border-red-500' : ''}`} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone *</label>
            <input name="telephone" value={form.telephone} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.telephone ? 'border-red-500' : ''}`} />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Adresse</label>
            <input name="adresse" value={form.adresse} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          
          <div className="md:col-span-2 mt-3"><h4 className="font-semibold text-lg mb-3" style={{ color: '#191124' }}>Tuteur légal</h4></div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Nom tuteur *</label>
            <input name="tuteur" value={form.tuteur} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.tuteur ? 'border-red-500' : ''}`} />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Tél. tuteur *</label>
            <input name="telephoneTuteur" value={form.telephoneTuteur} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.telephoneTuteur ? 'border-red-500' : ''}`} />
          </div>
          
          <div className="md:col-span-2 mt-3"><h4 className="font-semibold text-lg mb-3" style={{ color: '#191124' }}>Affectation classe</h4></div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Classe *</label>
            <select name="classeId" value={form.classeId} onChange={handleChange} className={`w-full px-3 py-2 border rounded-lg ${errors.classeId ? 'border-red-500' : ''}`}>
              <option value={0}>Sélectionner</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.nom} - {c.niveau}</option>)}
            </select>
          </div>
        </div>
        
        <div className="p-6 border-t flex gap-3 justify-end" style={{ borderColor: '#FEE2E7' }}>
          <button onClick={onClose} className="px-6 py-2 border rounded-lg hover:bg-gray-50">Annuler</button>
          <button onClick={handleSubmit} disabled={loading} className="px-6 py-2 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <Save className="w-4 h-4" />{loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
}

// Vue détails
const DetailModal = ({ isOpen, onClose, student }: DetailModalProps) => {
  if (!isOpen || !student) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
        <div className="p-6 border-b flex justify-between" style={{ borderColor: '#FEE2E7' }}>
          <h3 className="text-2xl font-bold" style={{ color: '#191124' }}>Détails étudiant</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <div className="flex gap-6 mb-6">
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-white" style={{ backgroundColor: '#191124' }}>
              {student.prenom[0]}{student.nom[0]}
            </div>
            <div>
              <h4 className="text-2xl font-bold mb-1" style={{ color: '#191124' }}>{student.prenom} {student.nom}</h4>
              <p className="text-gray-600 mb-2">N°: {student.numeroEtudiant}</p>
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>{student.classe}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-sm text-gray-600">Email</p><p className="font-medium">{student.email}</p></div>
            <div><p className="text-sm text-gray-600">Téléphone</p><p className="font-medium">{student.telephone}</p></div>
            <div><p className="text-sm text-gray-600">Naissance</p><p className="font-medium">{new Date(student.dateNaissance).toLocaleDateString('fr-FR')}</p></div>
            <div><p className="text-sm text-gray-600">Adresse</p><p className="font-medium">{student.adresse || '-'}</p></div>
            <div className="col-span-2 mt-3 pt-3 border-t"><h5 className="font-semibold mb-2" style={{ color: '#191124' }}>Tuteur</h5></div>
            <div><p className="text-sm text-gray-600">Nom</p><p className="font-medium">{student.tuteur}</p></div>
            <div><p className="text-sm text-gray-600">Téléphone</p><p className="font-medium">{student.telephoneTuteur}</p></div>
          </div>
        </div>
        <div className="p-6 border-t flex justify-end" style={{ borderColor: '#FEE2E7' }}>
          <button onClick={onClose} className="px-6 py-2 rounded-lg text-white" style={{ backgroundColor: '#191124' }}>Fermer</button>
        </div>
      </div>
    </div>
  );
};

// App principale
export default function StudentsPage() { // Renamed from App to StudentsPage
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selected, setSelected] = useState<Student | null>(null);
  const [notif, setNotif] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    const [s, c] = await Promise.all([api.getStudents(), api.getClasses()]);
    setStudents(s);
    setClasses(c);
    setLoading(false);
  };

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotif({ message: msg, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const handleSave = async (data: StudentFormDataType) => {
    try {
      if (selected) { // It's an update operation
        await api.update(selected.id, data);
        notify('Étudiant modifié avec succès');
      } else { // It's a create operation
        await api.create(data);
        notify('Étudiant créé avec succès');
      }
      await loadData();
    } catch (e) {
      notify('Erreur lors de l\'enregistrement', 'error');
      console.error(e); // Log the actual error
      throw e;
    }
  };

  const handleDelete = async () => {
    try {
      if (!selected) return; // Should not happen if delete modal is open
      await api.delete(selected.id);
      notify('Étudiant supprimé avec succès');
      setShowDelete(false);
      await loadData();
    } catch (e) {
      notify('Erreur lors de la suppression', 'error');
      console.error(e); // Log the actual error
    }
  };

  const filtered = students.filter(s => {
    const match = s.nom.toLowerCase().includes(search.toLowerCase()) || s.prenom.toLowerCase().includes(search.toLowerCase()) || s.numeroEtudiant.toLowerCase().includes(search.toLowerCase());
    const classMatch = !filterClass || s.classeId === parseInt(filterClass);
    return match && classMatch;
  });

  if (loading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300" style={{ borderTopColor: '#FEE2E7' }}></div></div>;

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#f3f4f6' }}>
      {notif && <Notification message={notif.message} type={notif.type} onClose={() => setNotif(null)} />}
      
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: '#191124' }}>Gestion des Étudiants</h1>
            <p className="text-gray-600 mt-1">{filtered.length} étudiant(s)</p>
          </div>
          <button onClick={() => { setSelected(null); setShowForm(true); }} className="px-6 py-3 rounded-lg text-white flex items-center gap-2" style={{ backgroundColor: '#191124' }}>
            <UserPlus className="w-5 h-5" />Nouvel étudiant
          </button>
        </div>

        <div className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..." className="w-full pl-10 pr-4 py-3 border rounded-lg" />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select value={filterClass} onChange={e => setFilterClass(e.target.value)} className="w-full pl-10 pr-4 py-3 border rounded-lg">
              <option value="">Toutes classes</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead style={{ backgroundColor: '#fef2f4', borderBottom: '2px solid #FEE2E7' }}>
              <tr>
                <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>N° Étudiant</th>
                <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Nom Complet</th>
                <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Classe</th>
                <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Email</th>
                <th className="text-left py-4 px-6 font-semibold" style={{ color: '#191124' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-6 font-mono text-sm">{s.numeroEtudiant}</td>
                  <td className="py-4 px-6 font-medium" style={{ color: '#191124' }}>{s.prenom} {s.nom}</td>
                  <td className="py-4 px-6"><span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#FEE2E7', color: '#191124' }}>{s.classe}</span></td>
                  <td className="py-4 px-6 text-gray-600">{s.email}</td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button onClick={() => { setSelected(s); setShowDetail(true); }} className="p-2 hover:bg-gray-100 rounded-lg"><Eye className="w-4 h-4" style={{ color: '#191124' }} /></button>
                      <button onClick={() => { setSelected(s); setShowForm(true); }} className="p-2 hover:bg-gray-100 rounded-lg"><Edit className="w-4 h-4 text-blue-600" /></button>
                      <button onClick={() => { setSelected(s); setShowDelete(true); }} className="p-2 hover:bg-gray-100 rounded-lg"><Trash2 className="w-4 h-4 text-red-600" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-gray-500">Aucun étudiant trouvé</div>}
        </div>
      </div>

      <FormModal isOpen={showForm} onClose={() => setShowForm(false)} student={selected} classes={classes} onSave={handleSave} />
      <DetailModal isOpen={showDetail} onClose={() => setShowDetail(false)} student={selected} />
      <ConfirmModal isOpen={showDelete} onClose={() => setShowDelete(false)} onConfirm={handleDelete} student={selected} />
    </div>
  );
}