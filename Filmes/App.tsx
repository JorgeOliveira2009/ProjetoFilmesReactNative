import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Ionicons } from '@expo/vector-icons'

import { FavoritosProvider } from './assets/context/FavoritosContext'


import Inicio from '../Filmes/assets/pages/Inicio'
import Detalhes from './assets/pages/Detalhes'
import Favoritos from './assets/pages/Favoritos'
import Perfil from './assets/pages/Perfil'


const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()


function InicioStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#000',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      
      <Stack.Screen
        name="InicioLista"
        component={Inicio}
        options={{ headerShown: false }} 
      />

      
      <Stack.Screen
        name="Detalhes"
        component={Detalhes}
        options={({ route }: any) => ({
          title: route.params?.show?.name || 'Detalhes',
        })}
      />
    </Stack.Navigator>
  )
}


function FavoritosStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#000',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="FavoritosLista"
        component={Favoritos}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detalhes"
        component={Detalhes}
        options={({ route }: any) => ({
          title: route.params?.show?.name || 'Detalhes',
        })}
      />
    </Stack.Navigator>
  )
}

export default function App() {
  return (
   
    <FavoritosProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#fff',
              borderTopWidth: 1,
              borderTopColor: '#000',
            },
            tabBarActiveTintColor: '#000',
            tabBarInactiveTintColor: '#999',
            
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap

              if (route.name === 'Inicio') {
                iconName = focused ? 'home' : 'home-outline'
              } else if (route.name === 'Favoritos') {
                iconName = focused ? 'star' : 'star-outline'
              } else {
                iconName = focused ? 'person' : 'person-outline'
              }

              return <Ionicons name={iconName} size={size} color={color} />
            },
          })}
        >
          
          <Tab.Screen
            name="Inicio"
            component={InicioStack}
            options={{ tabBarLabel: 'Início' }}
          />

          
          <Tab.Screen
            name="Favoritos"
            component={FavoritosStack}
            options={{ tabBarLabel: 'Favoritos' }}
          />

          
          <Tab.Screen
            name="Perfil"
            component={Perfil}
            options={{ tabBarLabel: 'Perfil' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </FavoritosProvider>
  )
}
