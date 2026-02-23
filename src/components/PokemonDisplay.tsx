import type { Pokemon } from "../types/pokemon.interface";
import { GameState } from "../hooks/useGameManager";

interface Props {
    pokemon: Pokemon | null;
    gameState: GameState;
}

const PokemonDisplay = ({ pokemon, gameState }: Props) => {
  const showAnswer = gameState === GameState.Correct;
  const name = pokemon?.name || "Unknown";
  const imageUrl = pokemon?.image;
  return (
    <div
      className={`
        rounded-2xl
        shadow-sm
        border
        border-gray-100
        p-6
      `}
    >
      <div className="card-header">
        <h2 className="text-4xl font-medium " style={{ justifySelf: "center" }}>
          {showAnswer ? `Es ${name.toUpperCase()}` : "¿Quién es ese Pokémon?"}
        </h2>
      </div>
      <div className="card-body">
        <img
          src={imageUrl}
          alt="Pokemon"
          style={{
            minWidth: 250,
            width: 300,
            minHeight: 250,
            height: 300,
            filter: showAnswer ? "none" : "brightness(0) invert(1)",
            transition: "filter 0.3s ease-in-out",
          }}
        />
      </div>
    </div>
  );
};

export default PokemonDisplay;
