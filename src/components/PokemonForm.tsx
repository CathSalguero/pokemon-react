interface PokemonFormProps {
  name: string;
  setName: (name: string) => void;
  handlePokemonNameSubmit: (userInput: string) => void;
}

const PokemonForm = ({ name, setName, handlePokemonNameSubmit }: PokemonFormProps) => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      console.log("Input vacío");
      return;
    }
    handlePokemonNameSubmit(name);
    setName("");
  };

  return (
    <form className="p-6 rounded-lg shadow-md" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium mb-1">Nombre</label>
        <input
          type="text"
          placeholder="Ej: Pikachu"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        disabled={!name.trim()}
      >
        Jugar
      </button>
    </form>
  );
};

export default PokemonForm;
