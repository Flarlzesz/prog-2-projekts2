import type { Pokemon } from './types'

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

interface PokemonCardProps {
  pokemon: Pokemon
  onClick: (name: string) => void
}

export default function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default ||
    ''

  return (
    <div
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 overflow-hidden border border-gray-100"
      onClick={() => onClick(pokemon.name)}
    >
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 flex justify-center items-center h-40">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="h-32 w-32 object-contain drop-shadow-md"
          />
        ) : (
          <div className="h-32 w-32 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-400 font-mono mb-1">
          #{String(pokemon.id).padStart(3, '0')}
        </p>
        <h3 className="text-lg font-bold capitalize text-gray-800 mb-2">
          {pokemon.name}
        </h3>
        <div className="flex gap-1 flex-wrap">
          {pokemon.types.map(({ type }) => (
            <span
              key={type.name}
              className={`text-xs text-white px-2 py-0.5 rounded-full font-medium capitalize ${TYPE_COLORS[type.name] || 'bg-gray-400'}`}
            >
              {type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
