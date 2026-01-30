/**
 * Un composant simple pour afficher un indicateur de chargement.
 * Utile pendant les appels API ou la vérification de l'authentification.
 */
const Loader = () => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );
};

export default Loader;
