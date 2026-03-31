export interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export interface PokemonMove {
  move: {
    name: string
    url: string
  }
}

export interface PokemonSpeciesResponse {
  flavor_text_entries: {
    flavor_text: string
    language: {
      name: string
    }
  }[]
  genera: {
    genus: string
    language: {
      name: string
    }
  }[]
}
