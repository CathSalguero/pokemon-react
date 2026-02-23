import { PokemonService } from "../services/pokemon.service";
import type { Pokemon } from "../types/pokemon.interface"; // Adjust the import path based on where Pokemon is defined
import { useCallback, useEffect, useState } from "react";

export const GameState = {
  Playing: "playing",
  Correct: "correct",
  Wrong: "wrong",
} as const;

export type GameState = (typeof GameState)[keyof typeof GameState];

export const useGameManager = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [gameState, setGameState] = useState<GameState>(GameState.Playing);

  const handlePokemonNameSubmit = useCallback(
    (userInput: string) => {
      if (!pokemon) return;

      const isValid = PokemonService.isPokemonNameValid(
        pokemon.name,
        userInput,
      );
      setGameState(isValid ? GameState.Correct : GameState.Wrong);
      console.log("Game State:", isValid ? GameState.Correct : GameState.Wrong);
    },
    [pokemon]
  );

  const loadNewPokemon = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGameState(GameState.Playing);
    try {
      const randomPokemon = await PokemonService.getRandomPokemon();
      setPokemon(randomPokemon);
      console.log(randomPokemon.name);
    } catch (err) {
      setError((err as Error).message || "Error fetching Pokémon");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNewPokemon();
  }, [loadNewPokemon]);

  return {
    pokemon,
    isLoading,
    error,
    loadNewPokemon,
    handlePokemonNameSubmit,
    gameState,
  };
};
