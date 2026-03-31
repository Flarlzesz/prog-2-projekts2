import { useState } from 'react'
import PokemonCatalog from './features/catalog/PokemonCatalog'
import PokemonDetail from './features/detail/PokemonDetail'

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50">
      <header className="bg-red-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-full border-4 border-gray-800 flex items-center justify-center">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
          </div>
          <h1
            className="text-2xl font-bold cursor-pointer hover:text-red-100 transition-colors"
            onClick={() => setSelectedPokemon(null)}
          >
            Pokédex
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {selectedPokemon ? (
          <PokemonDetail
            name={selectedPokemon}
            onBack={() => setSelectedPokemon(null)}
          />
        ) : (
          <PokemonCatalog onSelectPokemon={setSelectedPokemon} />
        )}
      </main>
    </div>
  )
}

export default App
