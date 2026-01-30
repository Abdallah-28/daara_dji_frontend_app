import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
// import { teacherApi } from '@/api/teacher.api'; // À décommenter quand l'API sera prête
// import { Teacher } from '@/types'; // À définir dans types/index.ts

// Type fictif pour un professeur
interface Teacher {
  id: number;
  name: string;
  subject: string;
  email: string;
}

// Données fictives
const MOCK_TEACHERS: Teacher[] = [
  { id: 1, name: 'Professeur Diallo', subject: 'Mathématiques', email: 'diallo@email.com' },
  { id: 2, name: 'Madame Sow', subject: 'Français', email: 'sow@email.com' },
  { id: 3, name: 'Monsieur Traoré', subject: 'Physique-Chimie', email: 'traore@email.com' },
];

/**
 * Page de gestion des professeurs pour l'administrateur.
 * Affiche la liste des professeurs et permet d'ajouter, modifier ou supprimer.
 */
const TeachersPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(MOCK_TEACHERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const handleAddEditTeacher = (teacher: Teacher) => {
    // Logique pour ajouter/modifier un professeur (simulée)
    if (teacher.id) {
      setTeachers(teachers.map(t => t.id === teacher.id ? teacher : t));
    } else {
      setTeachers([...teachers, { ...teacher, id: teachers.length + 1 }]);
    }
    setIsModalOpen(false);
    setEditingTeacher(null);
  };

  const handleDeleteTeacher = (id: number) => {
    // Logique pour supprimer un professeur (simulée)
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const openAddModal = () => {
    setEditingTeacher(null);
    setIsModalOpen(true);
  };

  const openEditModal = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Gestion des Professeurs</h2>
        <button
          onClick={openAddModal}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center space-x-2"
        >
          <PlusCircle size={20} />
          <span>Ajouter un professeur</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matière</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{teacher.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.subject}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => openEditModal(teacher)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => handleDeleteTeacher(teacher.id)} className="text-red-600 hover:text-red-900">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTeacher ? 'Modifier un professeur' : 'Ajouter un professeur'}
      >
        <TeacherForm
          initialData={editingTeacher}
          onSubmit={handleAddEditTeacher}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default TeachersPage;

// Composant interne pour le formulaire d'ajout/modification de professeur
interface TeacherFormProps {
  initialData: Teacher | null;
  onSubmit: (teacher: Teacher) => void;
  onCancel: () => void;
}

const TeacherForm = ({ initialData, onSubmit, onCancel }: TeacherFormProps) => {
  const [name, setName] = useState(initialData?.name || '');
  const [subject, setSubject] = useState(initialData?.subject || '');
  const [email, setEmail] = useState(initialData?.email || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ id: initialData?.id || 0, name, subject, email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Matière</label>
        <input
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          {initialData ? 'Modifier' : 'Ajouter'}
        </button>
      </div>
    </form>
  );
};
