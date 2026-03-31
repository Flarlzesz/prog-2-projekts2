import axios from 'axios'
import type { PokemonListResponse, Pokemon } from './types'

const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(limit = 151, offset = 0): Promise<PokemonListResponse> {
  const response = await axios.get<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  )
  return response.data
}

export async function fetchPokemonByName(name: string): Promise<Pokemon> {
  const response = await axios.get<Pokemon>(`${BASE_URL}/pokemon/${name}`)
  return response.data
}

export async function fetchMultiplePokemon(names: string[]): Promise<Pokemon[]> {
  const promises = names.map(name => fetchPokemonByName(name))
  return Promise.all(promises)
}
