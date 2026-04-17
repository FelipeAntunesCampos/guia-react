import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar } from 'react-native';
import dados from '../data/maresias.json';
import CardFeed from '../components/CardFeed.js';

export default function ListScreen({ route }) {
  const { categoria } = route.params;
  
  const dadosFiltrados = dados.filter(item => item.tipo === categoria);

  const renderTitle = () => (
    <View style={styles.header}>
      <Text style={styles.pageTitle}>
        {categoria === 'ponto' ? 'Explore a Costa Norte' : 'Sabor à Beira Mar'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <FlatList 
        data={dadosFiltrados}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <CardFeed item={item} />}
        ListHeaderComponent={renderTitle}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFCF4', paddingHorizontal: 20 },
  header: { paddingTop: 60, marginBottom: 20 },
  pageTitle: { fontSize: 32, fontWeight: '900', color: '#005C58', lineHeight: 36 }
});