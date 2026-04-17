import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import dados from '../data/maresias.json';
import CardFeed from '../components/CardFeed.js';

export default function HomeScreen({ navigation }) {
  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu" size={28} color="#005C58" />
      </TouchableOpacity>
      <Text style={styles.logoText}>MARESIAS</Text>
      <Ionicons name="person-circle" size={32} color="#005C58" />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <FlatList 
        data={dados}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <CardFeed item={item} />}
        ListHeaderComponent={renderHeader} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFCF4', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, marginBottom: 20 },
  logoText: { fontSize: 18, fontWeight: '900', color: '#005C58', letterSpacing: 1 }
});