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

export default function CartaoFavorito({ show, onVerDetalhes }: Props) {
  const { removerFavorito } = useFavoritos()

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

          <TouchableOpacity style={estilos.botaoRemover} onPress={() => removerFavorito(show.id)}>
            <Text style={estilos.botaoRemoverTexto}>Remover</Text>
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
    width: 80,
    height: 110,
  },
  semImagem: {
    width: 80,
    height: 110,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  semImagemTexto: {
    fontSize: 10,
    color: '#666',
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  genero: {
    fontSize: 12,
    color: '#444',
    marginTop: 3,
  },
  botoes: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  botaoDetalhes: {
    borderWidth: 1,
    borderColor: '#000',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  botaoDetalhesTexto: {
    fontSize: 11,
    color: '#000',
  },
  botaoRemover: {
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#000',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  botaoRemoverTexto: {
    fontSize: 11,
    color: '#fff',
  },
})
