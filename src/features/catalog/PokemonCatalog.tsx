import { useState, useEffect } from 'react'
import { fetchPokemonList, fetchMultiplePokemon } from './api'
import type { Pokemon } from './types'
import PokemonCard from './PokemonCard'
import TypeFilter from './TypeFilter'
import SearchBar from '../../components/SearchBar'
import LoadingSpinner from '../../components/LoadingSpinner'
import ErrorMessage from '../../components/ErrorMessage'

interface PokemonCatalogProps {
  onSelectPokemon: (name: string) => void
}

export default function PokemonCatalog({ onSelectPokemon }: PokemonCatalogProps) {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  useEffect(() => {
    async function loadPokemon() {
      try {
        setLoading(true)
        setError(null)
        const list = await fetchPokemonList(151)
        const names = list.results.map(p => p.name)
        const pokemon = await fetchMultiplePokemon(names)
        setAllPokemon(pokemon)
      } catch {
        setError('Neizdevās ielādēt Pokémon sarakstu. Lūdzu, mēģini vēlreiz.')
      } finally {
        setLoading(false)
      }
    }
    loadPokemon()
  }, [])

  const filtered = allPokemon.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesType =
      selectedType === 'all' || p.types.some(t => t.type.name === selectedType)
    return matchesSearch && matchesType
  })

  if (loading) return <LoadingSpinner message="Ielādē Pokémon..." />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Pirmās paaudzes Pokémon</h2>
        <p className="text-gray-500">Atrod un apskati 151 oriģinālos Pokémon</p>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Meklē Pokémon..." />
      <TypeFilter selectedType={selectedType} onChange={setSelectedType} />

      <p className="text-sm text-gray-500 mb-4">
        Parādīti: <span className="font-semibold text-gray-700">{filtered.length}</span> no {allPokemon.length}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl">Pokémon nav atrasts</p>
          <p className="text-sm mt-2">Mēģini mainīt meklēšanas vārdus vai filtru</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map(pokemon => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={onSelectPokemon}
            />
          ))}
        </div>
      )}
    </div>
  )
}
