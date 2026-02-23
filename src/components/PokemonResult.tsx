import { GameState } from "../hooks/useGameManager";
import type { Pokemon } from "../types/pokemon.interface";

interface PokemonResultProps {
  loadNewPokemon: () => void;
  pokemon: Pokemon | null;
  gameState: GameState;
}

const PokemonResult = ({
  loadNewPokemon,
  pokemon,
  gameState,
}: PokemonResultProps) => {
  if (!pokemon) return;

  const message =
    gameState === "correct"
      ? "¡Pokémon encontrado!"
      : "El Pokemon es: " + pokemon.name.toUpperCase();

  if (gameState === "playing") return null;
  return (
    <div>
      <div>
        <div
          className={`p-4 rounded-lg text-white ${
            gameState === "correct" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          <p className="text-center">{message}</p>
        </div>
        <button
          onClick={loadNewPokemon}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Jugar de nuevo
        </button>
      </div>
    </div>
  );
};

export default PokemonResult;
