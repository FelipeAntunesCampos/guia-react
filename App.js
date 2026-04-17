import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen.js';
import ListScreen from './src/screens/ListScreen.js';
import DetalhesScreen from './src/screens/DetalhesScreen.js';
import CidadeScreen from './src/screens/CidadeScreen.js';
import ContatoScreen from './src/screens/ContatoScreen.js';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator(); 

function TabNavigator() {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false, 
        tabBarActiveTintColor: '#005C58',
        tabBarInactiveTintColor: '#A0A0A0',
        tabBarStyle: { backgroundColor: '#FDFCF4', borderTopWidth: 0, elevation: 0, height: 65, paddingBottom: 10, paddingTop: 5 }
      }}
    >
      <Tab.Screen 
        name="Início" 
        component={HomeScreen} 
        options={{ tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color} /> }}
      />
      <Tab.Screen 
        name="Pontos" 
        component={ListScreen} 
        initialParams={{ categoria: 'ponto' }}
        options={{ tabBarIcon: ({color}) => <Ionicons name="map" size={24} color={color} /> }}
      />
      <Tab.Screen 
        name="Gastronomia" 
        component={ListScreen} 
        initialParams={{ categoria: 'restaurante' }}
        options={{ tabBarIcon: ({color}) => <Ionicons name="restaurant" size={24} color={color} /> }}
      />
    </Tab.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false, 
        drawerActiveTintColor: '#005C58',
        drawerActiveBackgroundColor: '#9BE58A', 
        drawerInactiveTintColor: '#111',
        drawerStyle: { backgroundColor: '#FDFCF4', width: 280 }
      }}
    >
      <Drawer.Screen 
        name="HomeApp" 
        component={TabNavigator} 
        options={{ 
          drawerLabel: 'Explorar Maresias',
          drawerIcon: ({color}) => <Ionicons name="compass-outline" size={22} color={color} />
        }} 
      />
      <Drawer.Screen 
        name="Cidade" 
        component={CidadeScreen} 
        options={{ 
          drawerLabel: 'Sobre a Cidade',
          drawerIcon: ({color}) => <Ionicons name="information-circle-outline" size={22} color={color} />
        }} 
      />
      <Drawer.Screen 
        name="Contato" 
        component={ContatoScreen} 
        options={{ 
          drawerLabel: 'Fale Conosco',
          drawerIcon: ({color}) => <Ionicons name="chatbubbles-outline" size={22} color={color} />
        }} 
      />
    </Drawer.Navigator>
  );
}


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={DrawerNavigator} />
        <Stack.Screen name="Detalhes" component={DetalhesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}