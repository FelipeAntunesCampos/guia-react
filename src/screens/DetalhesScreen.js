import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetalhesScreen({ route, navigation }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
      
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.imagem }} style={styles.image} />
          
          <View style={styles.headerOverlay}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color="#005C58" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart-outline" size={24} color="#005C58" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.tipo === 'ponto' ? 'PONTO TURÍSTICO' : 'GASTRONOMIA'}</Text>
          </View>
          
          <Text style={styles.title}>{item.nome}</Text>
          
          <View style={styles.locationRow}>
            <Ionicons name="location" size={18} color="#005C58" />
            <Text style={styles.locationText}>{item.localizacao}</Text>
          </View>

          <View style={styles.infoPillsContainer}>
            <View style={styles.infoPill}>
              <Ionicons name="star" size={16} color="#005C58" />
              <Text style={styles.infoPillText}>4.9</Text>
            </View>
            <View style={styles.infoPill}>
              <Ionicons name="time-outline" size={16} color="#005C58" />
              <Text style={styles.infoPillText}>Aberto</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Visão Geral</Text>
          <Text style={styles.description}>{item.descricaoCompleta}</Text>

          <TouchableOpacity style={styles.mapCard}>
            <Ionicons name="map-outline" size={28} color="#FFF" />
            <Text style={styles.mapCardText}>Ver no Mapa</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>


      <View style={styles.footer}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Traçar Rota</Text>
          <Ionicons name="navigate" size={20} color="#005C58" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FDFCF4' 
  },
  imageContainer: { 
    width: '100%', 
    height: 450 
  },
  image: { 
    width: '100%', 
    height: '100%' 
  },
  headerOverlay: { 
    position: 'absolute', 
    top: 50, 
    left: 20, 
    right: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  iconButton: { 
    backgroundColor: '#FDFCF4', 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 5 
  },
  content: { 
    backgroundColor: '#FDFCF4', 
    borderTopLeftRadius: 32, 
    borderTopRightRadius: 32, 
    marginTop: -32, 
    padding: 24 
  },
  tag: { 
    backgroundColor: '#9BE58A', 
    alignSelf: 'flex-start', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 12, 
    marginBottom: 16 
  },
  tagText: { 
    color: '#005C58', 
    fontSize: 10, 
    fontWeight: 'bold', 
    letterSpacing: 0.5 
  },
  title: { 
    fontSize: 32, 
    fontWeight: '900', 
    color: '#111', 
    lineHeight: 36, 
    marginBottom: 10 
  },
  locationRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  locationText: { 
    fontSize: 14, 
    color: '#666', 
    marginLeft: 6, 
    fontWeight: '500' 
  },
  infoPillsContainer: { 
    flexDirection: 'row', 
    marginBottom: 30 
  },
  infoPill: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F9F5DE', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 16, 
    marginRight: 10 
  },
  infoPillText: { 
    color: '#005C58', 
    fontWeight: 'bold', 
    marginLeft: 6, 
    fontSize: 12 
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: '900', 
    color: '#111', 
    marginBottom: 12 
  },
  description: { 
    fontSize: 15, 
    color: '#555', 
    lineHeight: 24, 
    marginBottom: 30 
  },
  mapCard: { 
    backgroundColor: '#005C58', 
    borderRadius: 20, 
    padding: 20, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 20 
  },
  mapCardText: { 
    color: '#FFF', 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginLeft: 10 
  },
  footer: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: '#FDFCF4', 
    padding: 20, 
    paddingBottom: 30, 
    borderTopWidth: 1, 
    borderColor: '#EEE' 
  },
  actionButton: { 
    backgroundColor: '#9BE58A', 
    paddingVertical: 16, 
    borderRadius: 16, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  actionButtonText: { 
    color: '#005C58', 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginRight: 8 
  }
});