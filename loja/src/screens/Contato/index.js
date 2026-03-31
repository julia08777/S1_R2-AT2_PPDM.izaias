import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Informações de Contato</Text>
      <View style={styles.infoBox}>
        <Text style={styles.label}>Telefone:</Text>
        <Text style={styles.text}>(11) 4002-8922</Text>
        <Text style={styles.label}>WhatsApp:</Text>
        <Text style={styles.text}>(11) 99999-0000</Text>
        <Text style={styles.label}>Endereço:</Text>
        <Text style={styles.text}>Av.Paulista, 1000 - São Paulo/SP</Text>
        <Text style={styles.label}> CNPJ:</Text>
        <Text style={styles.text}>12.345.678/0001-99</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
     flex: 1, 
     padding: 20,
     backgroundColor: '#fff' },

  header: {
     fontSize: 22, 
     fontWeight: 'bold', 
     marginBottom: 20, 
     color: '#34495e' },

  infoBox: { 
    backgroundColor: '#ecf0f1', 
    padding: 15, borderRadius: 10 },

  label: { 
    fontWeight: 'bold', marginTop: 10, color: '#2c3e50' },
    
  text: { 
    fontSize: 16, marginBottom: 5 }
});