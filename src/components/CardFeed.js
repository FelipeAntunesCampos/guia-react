import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


const CORES = {
  fundo: '#FDFCF4',
  teal: '#005C58',
  neon: '#9BE58A',
  textoClaro: '#FFF',
  textoEscuro: '#111',
  fallbackImage: '#EAEFD3' 
};

export default function CardFeed({ item }) {
  const navigation = useNavigation();

  if (item.tipo === 'hero') {
    return (
      <View style={styles.heroContainer}>
        <ImageBackground 
          source={{ uri: item.imagem }} 
          style={styles.heroImage}
          imageStyle={{ borderRadius: 24 }}
        >
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>
            <Text style={styles.heroTitle}>{item.titulo}</Text>
            <Text style={styles.heroSub}>{item.subtitulo}</Text>
          </View>
        </ImageBackground>
      </View>
    );
  }

  if (item.tipo === 'clima') {
    return (
      <View style={styles.weatherWidget}>
        <View style={styles.weatherItem}>
          <Ionicons name="sunny-outline" size={24} color={CORES.teal} />
          <View style={styles.weatherTextGroup}>
            <Text style={styles.weatherLabel}>CLIMA AGORA</Text>
            <Text style={styles.weatherValue}>{item.temp}</Text>
          </View>
        </View>
        <View style={styles.dividerVertical} />
        <View style={styles.weatherItem}>
          <Ionicons name="water-outline" size={24} color={CORES.teal} />
          <View style={styles.weatherTextGroup}>
            <Text style={styles.weatherLabel}>ONDAS</Text>
            <Text style={styles.weatherValue}>{item.ondas}</Text>
          </View>
        </View>
      </View>
    );
  }

  if (item.tipo === 'newsletter') {
    return (
      <View style={styles.newsletterCard}>
        <Text style={styles.newsTitle}>Receba curadorias exclusivas no seu email.</Text>
        <TextInput style={styles.input} placeholder="Seu melhor email" placeholderTextColor="#666" />
        <TouchableOpacity style={styles.newsButton}>
          <Text style={styles.newsButtonText}>Inscrever</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.cardStandard}>
      <View style={[styles.imageWrapper, { backgroundColor: CORES.fallbackImage }]}>
        <Image 
          source={{ uri: item.imagem }} 
          style={styles.cardImage} 
          resizeMode="cover"
        />
        <View style={[styles.tagStandard, { backgroundColor: item.tipo === 'ponto' ? CORES.teal : CORES.neon }]}>
          <Text style={[styles.tagTextStandard, { color: item.tipo === 'ponto' ? CORES.fundo : CORES.teal }]}>
            {item.tipo === 'ponto' ? 'EXPLORAR' : 'GASTRONOMIA'}
          </Text>
        </View>
      </View>
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <Text style={styles.rating}>★ 4.9</Text>
        </View>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.descricaoCurta}</Text>
        <TouchableOpacity 
          style={styles.cardButton} 
          onPress={() => navigation.navigate('Detalhes', { item })}
        >
          <Text style={styles.cardButtonText}>Ver Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroContainer: { height: 400, borderRadius: 24, marginBottom: 20, elevation: 5 },
  heroImage: { flex: 1, justifyContent: 'flex-end', borderRadius: 24 },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 24 },
  heroContent: { padding: 20 },
  tag: { backgroundColor: CORES.neon, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 12 },
  tagText: { color: CORES.teal, fontSize: 10, fontWeight: 'bold' },
  heroTitle: { color: CORES.textoClaro, fontSize: 32, fontWeight: '900', lineHeight: 36, marginBottom: 10 },
  heroSub: { color: CORES.textoClaro, fontSize: 14, opacity: 0.9 },


  weatherWidget: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#F9F5DE', padding: 20, borderRadius: 20, marginBottom: 20, alignItems: 'center' },
  weatherItem: { flexDirection: 'row', alignItems: 'center' },
  dividerVertical: { width: 1, height: 30, backgroundColor: 'rgba(0,92,88,0.1)' },
  weatherTextGroup: { marginLeft: 10 },
  weatherLabel: { fontSize: 10, color: '#666', fontWeight: 'bold' },
  weatherValue: { fontSize: 16, color: CORES.teal, fontWeight: '900' },

  newsletterCard: { backgroundColor: CORES.neon, padding: 24, borderRadius: 24, marginBottom: 30 },
  newsTitle: { fontSize: 24, fontWeight: '900', color: CORES.teal, marginBottom: 10 },
  input: { backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 16, padding: 15, marginBottom: 15, fontSize: 14, color: '#111' },
  newsButton: { backgroundColor: CORES.teal, padding: 16, borderRadius: 16, alignItems: 'center' },
  newsButtonText: { color: CORES.textoClaro, fontWeight: 'bold', fontSize: 16 },

  cardStandard: { backgroundColor: CORES.fundo, borderRadius: 24, marginBottom: 30 },
  imageWrapper: { width: '100%', height: 200, borderRadius: 24, overflow: 'hidden' },
  cardImage: { width: '100%', height: '100%' },
  tagStandard: { position: 'absolute', top: 15, left: 15, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, zIndex: 10 },
  tagTextStandard: { fontSize: 10, fontWeight: 'bold' },
  cardContent: { paddingTop: 15 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 20, fontWeight: '900', color: CORES.textoEscuro },
  rating: { fontSize: 14, fontWeight: 'bold', color: CORES.teal },
  cardDesc: { fontSize: 13, color: '#666', marginBottom: 15, lineHeight: 20 },
  cardButton: { backgroundColor: CORES.teal, paddingVertical: 12, borderRadius: 12, alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 24 },
  cardButtonText: { color: CORES.textoClaro, fontWeight: 'bold', fontSize: 14 }
});