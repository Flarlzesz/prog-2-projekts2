import { useState, useEffect } from 'react'
import { fetchPokemonDetail, fetchPokemonSpecies } from './api'
import type { Pokemon } from '../catalog/types'
import type { PokemonSpeciesResponse } from './types'
import LoadingSpinner from '../../components/LoadingSpinner'
import ErrorMessage from '../../components/ErrorMessage'

const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-400',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-400',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-yellow-700',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-700',
  steel: 'bg-gray-500',
  fairy: 'bg-pink-400',
}

const STAT_COLORS: Record<string, string> = {
  hp: 'bg-red-500',
  attack: 'bg-orange-500',
  defense: 'bg-yellow-500',
  'special-attack': 'bg-blue-500',
  'special-defense': 'bg-green-500',
  speed: 'bg-pink-500',
}

interface PokemonDetailProps {
  name: string
  onBack: () => void
}

export default function PokemonDetail({ name, onBack }: PokemonDetailProps) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [species, setSpecies] = useState<PokemonSpeciesResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDetail() {
      try {
        setLoading(true)
        setError(null)
        const poke = await fetchPokemonDetail(name)
        setPokemon(poke)
        const spec = await fetchPokemonSpecies(poke.id)
        setSpecies(spec)
      } catch {
        setError('Neizdevās ielādēt Pokémon informāciju.')
      } finally {
        setLoading(false)
      }
    }
    loadDetail()
  }, [name])

  if (loading) return <LoadingSpinner message={`Ielādē ${name}...`} />
  if (error) return <ErrorMessage message={error} onRetry={onBack} />
  if (!pokemon) return null

  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default ||
    ''

  const description = species?.flavor_text_entries
    .find(e => e.language.name === 'en')
    ?.flavor_text.replace(/\f/g, ' ')

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-red-600 hover:text-red-800 font-medium transition-colors"
      >
        ← Atpakaļ uz sarakstu
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-red-500 to-orange-400 p-8 flex flex-col items-center">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={pokemon.name}
              className="h-48 w-48 object-contain drop-shadow-2xl"
            />
          )}
          <p className="text-white/80 text-sm font-mono mt-2">
            #{String(pokemon.id).padStart(3, '0')}
          </p>
          <h2 className="text-4xl font-bold text-white capitalize mt-1">
            {pokemon.name}
          </h2>
          <div className="flex gap-2 mt-3">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className={`text-sm text-white px-3 py-1 rounded-full font-medium capitalize ${TYPE_COLORS[type.name] || 'bg-gray-400'}`}
              >
                {type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {description && (
            <p className="text-gray-600 text-center italic leading-relaxed">
              "{description}"
            </p>
          )}

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-2xl font-bold text-gray-800">{(pokemon.height / 10).toFixed(1)}m</p>
              <p className="text-xs text-gray-500 mt-1">Augstums</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-2xl font-bold text-gray-800">{(pokemon.weight / 10).toFixed(1)}kg</p>
              <p className="text-xs text-gray-500 mt-1">Svars</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-2xl font-bold text-gray-800">{pokemon.base_experience}</p>
              <p className="text-xs text-gray-500 mt-1">Pieredze</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Statistika</h3>
            <div className="space-y-2">
              {pokemon.stats.map(({ stat, base_stat }) => (
                <div key={stat.name} className="flex items-center gap-3">
                  <span className="text-sm text-gray-500 capitalize w-32 shrink-0">
                    {stat.name}
                  </span>
                  <span className="text-sm font-bold text-gray-700 w-8 text-right shrink-0">
                    {base_stat}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${STAT_COLORS[stat.name] || 'bg-blue-400'}`}
                      style={{ width: `${Math.min((base_stat / 255) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Spējas</h3>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <span
                  key={ability.name}
                  className={`px-3 py-1 rounded-full text-sm capitalize font-medium ${
                    is_hidden
                      ? 'bg-purple-100 text-purple-700 border border-purple-200'
                      : 'bg-blue-100 text-blue-700 border border-blue-200'
                  }`}
                >
                  {ability.name}
                  {is_hidden && <span className="ml-1 text-xs opacity-70">(slēpta)</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
