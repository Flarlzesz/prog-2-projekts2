const TYPES = [
  'all', 'fire', 'water', 'grass', 'electric', 'psychic',
  'ice', 'dragon', 'dark', 'fairy', 'normal', 'fighting',
  'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel'
]

const TYPE_COLORS: Record<string, string> = {
  all: 'bg-gray-600',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400',
  psychic: 'bg-pink-500',
  ice: 'bg-cyan-400',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-700',
  fairy: 'bg-pink-400',
  normal: 'bg-gray-400',
  fighting: 'bg-red-700',
  flying: 'bg-indigo-400',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  rock: 'bg-yellow-700',
  bug: 'bg-lime-500',
  ghost: 'bg-purple-700',
  steel: 'bg-gray-500',
}

interface TypeFilterProps {
  selectedType: string
  onChange: (type: string) => void
}

export default function TypeFilter({ selectedType, onChange }: TypeFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 my-4">
      {TYPES.map(type => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={`px-3 py-1 rounded-full text-sm font-medium capitalize transition-all duration-200 text-white
            ${TYPE_COLORS[type] || 'bg-gray-400'}
            ${selectedType === type ? 'ring-2 ring-offset-2 ring-gray-800 scale-105' : 'opacity-70 hover:opacity-100'}`}
        >
          {type}
        </button>
      ))}
    </div>
  )
}
