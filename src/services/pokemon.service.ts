import type { Pokemon } from "../types/pokemon.interface";
import { getRandomIntInclusive } from "../utils/random-number";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon";
const MAX_POKEMON_COUNT = 151;


const getRandomPokemon = async () => {
  try {
    const randomId = getRandomIntInclusive(1, MAX_POKEMON_COUNT);
    const response = await fetch(`${POKEMON_API_URL}/${randomId}`);

    if (!response.ok) {
      throw new Error(`Error fetching Pokémon with ID ${randomId}`);
    }

    const pokemonData = await response.json();

    return {
      id: pokemonData.id,
      name: pokemonData.name,
      image:
        pokemonData.sprites.other["official-artwork"].front_default ||
        pokemonData.sprites.front_default,
    } as Pokemon;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch Pokémon data");
  }
};

const isPokemonNameValid = (name: string, userInput: string): boolean => {
  return name.toLowerCase() === userInput.toLowerCase();
}

export const PokemonService = {
  getRandomPokemon,
  isPokemonNameValid
};