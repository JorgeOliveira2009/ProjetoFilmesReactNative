import React from 'react'
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native'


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
  route: {
    params: {
      show: Show
    }
  }
}


function limparHtml(texto: string | null): string {
  if (!texto) return 'Sem descrição disponível.'
  return texto.replace(/<[^>]*>/g, '')
}

export default function Detalhes({ route }: Props) {
  
  const { show } = route.params

  return (
    <SafeAreaView style={estilos.container}>
      <ScrollView contentContainerStyle={estilos.scroll}>

        
        {show.image ? (
          <Image source={{ uri: show.image.medium }} style={estilos.imagem} />
        ) : (
          <View style={estilos.semImagem}>
            <Text style={estilos.semImagemTexto}>Sem imagem</Text>
          </View>
        )}

        
        <Text style={estilos.nome}>{show.name}</Text>

        
        <View style={estilos.divisor} />

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>Gênero</Text>
          <Text style={estilos.valor}>
            {show.genres.length > 0 ? show.genres.join(', ') : 'Não informado'}
          </Text>
        </View>

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>Ano de lançamento</Text>
          <Text style={estilos.valor}>
            {show.premiered ? show.premiered.split('-')[0] : 'Não informado'}
          </Text>
        </View>

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>Avaliação</Text>
          <Text style={estilos.valor}>
            {show.rating.average ? `${show.rating.average} / 10` : 'Sem avaliação'}
          </Text>
        </View>

        <View style={estilos.divisor} />

    
        <Text style={estilos.label}>Sinopse</Text>
        <Text style={estilos.sinopse}>{limparHtml(show.summary)}</Text>

      </ScrollView>
    </SafeAreaView>
  )
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    padding: 16,
    alignItems: 'center',
  },
  imagem: {
    width: 180,
    height: 260,
    marginBottom: 16,
  },
  semImagem: {
    width: 180,
    height: 260,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  semImagemTexto: {
    color: '#666',
    fontSize: 13,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 12,
  },
  divisor: {
    height: 1,
    backgroundColor: '#000',
    width: '100%',
    marginVertical: 12,
  },
  campo: {
    width: '100%',
    marginBottom: 10,
  },
  label: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#000',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  valor: {
    fontSize: 14,
    color: '#222',
  },
  sinopse: {
    fontSize: 14,
    color: '#222',
    lineHeight: 22,
    marginTop: 6,
    width: '100%',
  },
})
