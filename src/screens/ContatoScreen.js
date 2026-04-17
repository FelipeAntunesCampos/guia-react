import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function ContatoScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#005C58" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contato</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>Estamos aqui para ajudar na sua viagem.</Text>

        <View style={styles.contactCard}>
          <Ionicons name="logo-whatsapp" size={28} color="#005C58" />
          <View style={styles.contactTextGroup}>
            <Text style={styles.contactTitle}>WhatsApp</Text>
            <Text style={styles.contactValue}>+55 11 99999-0000</Text>
          </View>
        </View>

        <View style={styles.contactCard}>
          <Ionicons name="mail" size={28} color="#005C58" />
          <View style={styles.contactTextGroup}>
            <Text style={styles.contactTitle}>E-mail</Text>
            <Text style={styles.contactValue}>turismo@maresiasguia.com</Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Envie uma mensagem</Text>
          
          <TextInput 
            style={styles.input} 
            placeholder="Seu Nome" 
            placeholderTextColor="#888"
          />
          <TextInput 
            style={styles.input} 
            placeholder="Seu E-mail" 
            placeholderTextColor="#888"
          />
          <TextInput 
            style={[styles.input, styles.textArea]} 
            placeholder="Como podemos ajudar?" 
            placeholderTextColor="#888"
            multiline={true}
            numberOfLines={4}
          />

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Enviar Mensagem</Text>
          </TouchableOpacity>
        </View>
        
        <View style={{ height: 40 }} />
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
  scrollView: { paddingHorizontal: 20 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  
  contactCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9F5DE', padding: 20, borderRadius: 20, marginBottom: 15 },
  contactTextGroup: { marginLeft: 15 },
  contactTitle: { fontSize: 12, color: '#666', fontWeight: 'bold' },
  contactValue: { fontSize: 16, color: '#005C58', fontWeight: '900' },

  formContainer: { backgroundColor: '#9BE58A', padding: 24, borderRadius: 24, marginTop: 20 },
  formTitle: { fontSize: 20, fontWeight: '900', color: '#005C58', marginBottom: 20 },
  input: { backgroundColor: 'rgba(255,255,255,0.7)', borderRadius: 16, padding: 15, marginBottom: 15, fontSize: 14, color: '#111' },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  submitButton: { backgroundColor: '#005C58', padding: 16, borderRadius: 16, alignItems: 'center', marginTop: 5 },
  submitButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});