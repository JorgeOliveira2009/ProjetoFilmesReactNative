import React, { createContext, useContext, useState } from 'react'


type Show = {
  id: number
  name: string
  image: { medium: string } | null
  genres: string[]
  rating: { average: number | null }
  premiered: string | null
  summary: string | null
}


type FavoritosContextType = {
  favoritos: Show[]
  adicionarFavorito: (show: Show) => void
  removerFavorito: (id: number) => void
  ehFavorito: (id: number) => boolean
}


const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined)


export function FavoritosProvider({ children }: { children: React.ReactNode }) {
  const [favoritos, setFavoritos] = useState<Show[]>([])

  
  function adicionarFavorito(show: Show) {
    setFavoritos((atual) => [...atual, show])
  }

  
  function removerFavorito(id: number) {
    setFavoritos((atual) => atual.filter((s) => s.id !== id))
  }

 
  function ehFavorito(id: number) {
    return favoritos.some((s) => s.id === id)
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, adicionarFavorito, removerFavorito, ehFavorito }}>
      {children}
    </FavoritosContext.Provider>
  )
}


export function useFavoritos() {
  const contexto = useContext(FavoritosContext)
  if (!contexto) {
    throw new Error('useFavoritos deve ser usado dentro de FavoritosProvider')
  }
  return contexto
}
