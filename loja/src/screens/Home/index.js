import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image 
  source={require('../../../assets/logo.png')} 
  style={styles.logo} 
/>
      <Text style={styles.title}>Charmy Bags</Text>
      <Text style={styles.description}>
         Minimalismo, elegância e personalidade. Sua nova bolsa favorita está aqui. </Text>
      
      <View style={styles.buttonContainer}>
        <Button title="Ver Produtos" onPress={() => navigation.navigate('Produtos')} color="#ccb22e" />
        <View style={{ marginVertical: 10 }} />
        <Button title="Entre em contato" onPress={() => navigation.navigate('Contato')} color="#dba634b1" />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
  backgroundColor: '#f5f5f5' },
 
  logo: { width: 120,
  height: 120,
  marginBottom: 20,
  borderRadius: 60 },

  title: { fontSize: 24,
  fontWeight: 'bold',
  marginBottom: 10,
  color: '#333' },
  
  description: { textAlign: 'center',
  marginBottom: 30, 
  color: '#66666600' },
  buttonContainer: { width: '100%' }
});