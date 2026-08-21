import React from 'react'
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import { useFavoritos } from '../context/FavoritosContext'


type Show = {
  id: number
  name: string
  image: { medium: string } | null
  genres: string[]
  rating: { average: number | null }
  premiered: string | null
  summary: string | null
}

type Props = {
  show: Show
  onVerDetalhes: (show: Show) => void 
}

export default function CartaoSerie({ show, onVerDetalhes }: Props) {
  const { adicionarFavorito, removerFavorito, ehFavorito } = useFavoritos()

  const favorito = ehFavorito(show.id)

  
  function toggleFavorito() {
    if (favorito) {
      removerFavorito(show.id)
    } else {
      adicionarFavorito(show)
    }
  }

  return (
    <View style={estilos.cartao}>
      
      {show.image ? (
        <Image source={{ uri: show.image.medium }} style={estilos.imagem} />
      ) : (
        <View style={estilos.semImagem}>
          <Text style={estilos.semImagemTexto}>Sem imagem</Text>
        </View>
      )}

      
      <View style={estilos.info}>
        
        <Text style={estilos.nome} numberOfLines={1}>
          {show.name}
        </Text>

        
        <Text style={estilos.genero}>
          {show.genres.length > 0 ? show.genres.join(', ') : 'Sem gênero'}
        </Text>

        
        <View style={estilos.botoes}>
          <TouchableOpacity style={estilos.botaoDetalhes} onPress={() => onVerDetalhes(show)}>
            <Text style={estilos.botaoDetalhesTexto}>Ver detalhes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[estilos.botaoFavorito, favorito && estilos.botaoFavoritoAtivo]}
            onPress={toggleFavorito}
          >
            <Text style={[estilos.botaoFavoritoTexto, favorito && estilos.botaoFavoritoTextoAtivo]}>
              {favorito ? '★ Salvo' : '☆ Salvar'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  imagem: {
    width: 90,
    height: 130,
  },
  semImagem: {
    width: 90,
    height: 130,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  semImagemTexto: {
    fontSize: 11,
    color: '#666',
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  genero: {
    fontSize: 12,
    color: '#444',
    marginTop: 4,
  },
  botoes: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  botaoDetalhes: {
    borderWidth: 1,
    borderColor: '#000',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  botaoDetalhesTexto: {
    fontSize: 12,
    color: '#000',
  },
  botaoFavorito: {
    borderWidth: 1,
    borderColor: '#000',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  botaoFavoritoAtivo: {
    backgroundColor: '#000',
  },
  botaoFavoritoTexto: {
    fontSize: 12,
    color: '#000',
  },
  botaoFavoritoTextoAtivo: {
    color: '#fff',
  },
})
