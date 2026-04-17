import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, StatusBar, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function CidadeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#005C58" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sobre a Cidade</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1590559899731-acb46a6f190e?auto=format&fit=crop&w=800&q=80' }} 
          style={styles.heroImage} 
        />

        <View style={styles.contentBox}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>HISTÓRIA E CULTURA</Text>
          </View>
          
          <Text style={styles.paragraph}>
            Maresias é um bairro localizado na cidade de São Sebastião, no litoral norte do estado de São Paulo. Descoberta por surfistas na década de 1980, a praia rapidamente se transformou de uma pequena vila de pescadores em um dos polos turísticos mais sofisticados e badalados do Brasil.
          </Text>

          <Text style={styles.paragraph}>
            Com 5 km de extensão, sua areia branca e mar agitado formam o cenário perfeito para a prática do surf. Não é à toa que Maresias é a terra natal do campeão mundial Gabriel Medina.
          </Text>

          <View style={styles.infoRow}>
            <Ionicons name="sunny" size={24} color="#005C58" />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoTitle}>Melhor época</Text>
              <Text style={styles.infoSub}>Dezembro a Março (Verão) / Abril a Junho (Surf)</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="car" size={24} color="#005C58" />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoTitle}>Distância</Text>
              <Text style={styles.infoSub}>Aproximadamente 170 km de São Paulo capital.</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFCF4' },
  customHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingTop: 60, 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  backButton: { 
    width: 45, 
    height: 45, 
    backgroundColor: '#9BE58A', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginRight: 15
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#005C58' },
  heroImage: { width: '90%', alignSelf: 'center', height: 200, borderRadius: 24, marginBottom: 20 },
  contentBox: { paddingHorizontal: 20 },
  tag: { backgroundColor: '#9BE58A', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginBottom: 16 },
  tagText: { color: '#005C58', fontSize: 10, fontWeight: 'bold' },
  paragraph: { fontSize: 15, color: '#555', lineHeight: 24, marginBottom: 20, textAlign: 'justify' },
  infoRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9F5DE', padding: 15, borderRadius: 16, marginBottom: 15 },
  infoTextGroup: { marginLeft: 15, flex: 1 },
  infoTitle: { fontWeight: 'bold', color: '#005C58', fontSize: 16 },
  infoSub: { color: '#666', fontSize: 13, marginTop: 2 }
});