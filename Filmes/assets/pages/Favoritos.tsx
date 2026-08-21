import React from 'react'
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native'
import { useFavoritos } from '../context/FavoritosContext'
import CartaoFavorito from '../components/CartaoFavorito'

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
  navigation: any
}

export default function Favoritos({ navigation }: Props) {
  
  const { favoritos } = useFavoritos()

  
  function verDetalhes(show: Show) {
    navigation.navigate('Inicio', {
      screen: 'Detalhes',
      params: { show },
    })
  }

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Favoritos</Text>

      
      {favoritos.length === 0 ? (
        <View style={estilos.vazio}>
          <Text style={estilos.vazioTexto}>Nenhuma série salva ainda.</Text>
          <Text style={estilos.vazioSubtexto}>
            Toque em "☆ Salvar" em qualquer série na aba Início.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CartaoFavorito show={item} onVerDetalhes={verDetalhes} />
          )}
          contentContainerStyle={estilos.lista}
        />
      )}
    </SafeAreaView>
  )
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderColor: '#000',
  },
  lista: {
    padding: 16,
  },
  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  vazioTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 6,
    textAlign: 'center',
  },
  vazioSubtexto: {
    fontSize: 13,
    color: '#555',
    textAlign: 'center',
  },
})
