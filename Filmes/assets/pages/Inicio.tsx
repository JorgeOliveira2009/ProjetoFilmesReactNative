import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native'
import CartaoSerie from '../components/CartaoSerie'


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

export default function Inicio({ navigation }: Props) {
  
  const [series, setSeries] = useState<Show[]>([])

  
  const [carregando, setCarregando] = useState(true)

  
  const [erro, setErro] = useState<string | null>(null)

  
  useEffect(() => {
    buscarSeries()
  }, [])

  
  async function buscarSeries() {
    try {
      const resposta = await fetch('https://api.tvmaze.com/shows')
      const dados = await resposta.json()
      setSeries(dados)
    } catch (e) {
      setErro('Não foi possível carregar as séries. Verifique sua conexão.')
    } finally {
      setCarregando(false)
    }
  }

  
  function verDetalhes(show: Show) {
    navigation.navigate('Detalhes', { show })
  }

  
  if (carregando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={estilos.textoCarregando}>Carregando séries...</Text>
      </View>
    )
  }

  
  if (erro) {
    return (
      <View style={estilos.centro}>
        <Text style={estilos.textoErro}>{erro}</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Séries</Text>

      
      <FlatList
        data={series}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CartaoSerie show={item} onVerDetalhes={verDetalhes} />
        )}
        contentContainerStyle={estilos.lista}
      />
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
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  textoCarregando: {
    marginTop: 12,
    fontSize: 14,
    color: '#444',
  },
  textoErro: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
})
