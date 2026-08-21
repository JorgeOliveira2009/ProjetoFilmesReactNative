import React from 'react'
import { View, Text, StyleSheet, SafeAreaView } from 'react-native'

export default function Perfil() {
  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Perfil</Text>

      <View style={estilos.conteudo}>
        
        <View style={estilos.avatar}>
          <Text style={estilos.avatarLetra}>J</Text>
        </View>

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>Nome</Text>
          <Text style={estilos.valor}>Jhon nuclear gangster bola8</Text>
        </View>

        <View style={estilos.divisor} />

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>E-mail</Text>
          <Text style={estilos.valor}>JhonGangsterNuclearBola8@gmail.com</Text>
        </View>

        <View style={estilos.divisor} />

        
        <View style={estilos.campo}>
          <Text style={estilos.label}>Sobre</Text>
          <Text style={estilos.valor}>
            jhon nuclear bola8 gangster
          </Text>
        </View>
      </View>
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
  conteudo: {
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  avatarLetra: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  campo: {
    width: '100%',
    marginBottom: 4,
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
    fontSize: 15,
    color: '#222',
    lineHeight: 22,
  },
  divisor: {
    height: 1,
    backgroundColor: '#000',
    width: '100%',
    marginVertical: 12,
  },
})
