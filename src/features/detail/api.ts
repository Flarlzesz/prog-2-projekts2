import axios from 'axios'
import type { PokemonSpeciesResponse } from './types'
import type { Pokemon } from '../catalog/types'

const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonDetail(name: string): Promise<Pokemon> {
  const response = await axios.get<Pokemon>(`${BASE_URL}/pokemon/${name}`)
  return response.data
}

export async function fetchPokemonSpecies(id: number): Promise<PokemonSpeciesResponse> {
  const response = await axios.get<PokemonSpeciesResponse>(`${BASE_URL}/pokemon-species/${id}`)
  return response.data
}
