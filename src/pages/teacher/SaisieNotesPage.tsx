import { useState } from 'react';
import TabButton from '@/components/ui/TabButton';
import { Save } from 'lucide-react';
// import { noteApi } from '@/api/note.api'; // À décommenter quand l'API sera prête
// import { Note, Student, Subject } from '@/types'; // À définir dans types/index.ts

// Types fictifs
interface Student {
  id: number;
  name: string;
}

interface Subject {
  id: number;
  name: string;
}

interface Note {
  studentId: number;
  subjectId: number;
  value: number | '';
}

// Données fictives
const MOCK_CLASSES = [
  { id: 1, name: 'Terminale S1' },
  { id: 2, name: 'Première L2' },
];

const MOCK_STUDENTS_BY_CLASS: { [key: number]: Student[] } = {
  1: [
    { id: 101, name: 'Fatou Dia' },
    { id: 102, name: 'Moussa Ndiaye' },
    { id: 103, name: 'Awa Fall' },
  ],
  2: [
    { id: 201, name: 'Pape Diop' },
    { id: 202, name: 'Khady Sene' },
  ],
};

const MOCK_SUBJECTS: Subject[] = [
  { id: 1, name: 'Mathématiques' },
  { id: 2, name: 'Physique' },
];

const MOCK_NOTES: Note[] = [
  { studentId: 101, subjectId: 1, value: 15 },
  { studentId: 101, subjectId: 2, value: 13 },
  { studentId: 102, subjectId: 1, value: 10 },
  { studentId: 103, subjectId: 1, value: 18 },
  // ... autres notes
];

/**
 * Page de saisie des notes pour les professeurs.
 * Permet de sélectionner une classe et une matière, puis d'entrer les notes des élèves.
 */
const SaisieNotesPage = () => {
  const [selectedClassId, setSelectedClassId] = useState<number | null>(MOCK_CLASSES[0]?.id || null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(MOCK_SUBJECTS[0]?.id || null);
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);

  const handleNoteChange = (studentId: number, subjectId: number, value: number | '') => {
    setNotes(prevNotes => {
      const existingNoteIndex = prevNotes.findIndex(
        n => n.studentId === studentId && n.subjectId === subjectId
      );

      if (existingNoteIndex > -1) {
        const updatedNotes = [...prevNotes];
        updatedNotes[existingNoteIndex] = { ...updatedNotes[existingNoteIndex], value };
        return updatedNotes;
      } else {
        return [...prevNotes, { studentId, subjectId, value }];
      }
    });
  };

  const getNoteValue = (studentId: number, subjectId: number): number | '' => {
    const note = notes.find(n => n.studentId === studentId && n.subjectId === subjectId);
    return note ? note.value : '';
  };

  const handleSaveNotes = () => {
    console.log('Notes à sauvegarder:', notes);
    alert('Notes sauvegardées (simulation) !');
    // Ici, on ferait un appel à noteApi.saveNotes(notes)
  };

  const currentStudents = selectedClassId ? MOCK_STUDENTS_BY_CLASS[selectedClassId] || [] : [];

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Saisie des Notes</h2>

      {/* Sélection de la classe */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Sélectionner une Classe</h3>
        <div className="flex border-b border-gray-200">
          {MOCK_CLASSES.map(c => (
            <TabButton
              key={c.id}
              label={c.name}
              isActive={selectedClassId === c.id}
              onClick={() => setSelectedClassId(c.id)}
            />
          ))}
        </div>
      </div>

      {selectedClassId && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Sélectionner une Matière</h3>
          <div className="flex border-b border-gray-200">
            {MOCK_SUBJECTS.map(s => (
              <TabButton
                key={s.id}
                label={s.name}
                isActive={selectedSubjectId === s.id}
                onClick={() => setSelectedSubjectId(s.id)}
              />
            ))}
          </div>
        </div>
      )}

      {selectedClassId && selectedSubjectId && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Notes pour {MOCK_SUBJECTS.find(s => s.id === selectedSubjectId)?.name} en {MOCK_CLASSES.find(c => c.id === selectedClassId)?.name}
          </h3>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Élève</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Note (sur 20)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentStudents.map((student) => (
                <tr key={student.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={getNoteValue(student.id, selectedSubjectId)}
                      onChange={(e) => handleNoteChange(student.id, selectedSubjectId, parseFloat(e.target.value) || '')}
                      className="w-24 border border-gray-300 rounded-md shadow-sm p-1 text-center"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSaveNotes}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center space-x-2"
            >
              <Save size={20} />
              <span>Sauvegarder les notes</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SaisieNotesPage;
