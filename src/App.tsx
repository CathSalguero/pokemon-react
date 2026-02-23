import { useState } from "react";
import PokemonDisplay from "./components/PokemonDisplay";
import PokemonForm from "./components/PokemonForm";
import PokemonResult from "./components/PokemonResult";
import { useGameManager } from "./hooks/useGameManager";

//import "./App.css"
const App = () => {
  const { pokemon, error, loadNewPokemon, handlePokemonNameSubmit, gameState } = useGameManager();

  const [name, setName] = useState("");

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  return (
    <div className="grid grid-cols-10 gap-4">
      <div className="col-span-10">
        <PokemonDisplay pokemon={pokemon} gameState={gameState} />
        <PokemonForm setName={setName} name={name} handlePokemonNameSubmit={handlePokemonNameSubmit}  />
        <PokemonResult loadNewPokemon={loadNewPokemon} pokemon={pokemon} gameState={gameState} />
      </div>
    </div>
  );
};

export default App;
