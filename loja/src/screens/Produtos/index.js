import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';

const produtos = [
  { id: 1, nome: 'Bolsa Tote', preco: 250, pix: 200, img: 'https://corello.vtexassets.com/arquivos/ids/669495/0002157110_308_1-TOTE-BOLSO-BAG-CHAMR-VISTA.jpg?v=638575317133430000' },
  { id: 2, nome: 'Mochila Feminina', preco: 200, pix: 150, img: 'https://img.irroba.com.br/fit-in/600x600/filters:fill(fff):quality(80)/arieiaou/catalog/mochila-balada-cinto/mochila-caramelo-7.JPG' },
  { id: 3, nome: 'Bolsa Transversal', preco: 200, pix: 180, img: 'https://images.tcdn.com.br/img/img_prod/1297713/bolsa_transversal_feminina_jane_couro_legitimo_preta_113_4_cffed0316694559c7e9d8fd4fefee447.jpg' },
  { id: 4, nome: 'Bolsa Clutch', preco: 150, pix: 120, img: 'https://constance.vtexassets.com/arquivos/ids/2381705-800-auto?v=638820447480600000&width=800&height=auto&aspect=true'},
  { id: 5, nome: 'Bolsa Jelly', preco: 419, pix: 390, img:'https://cdnimg.etiquetaunica.com.br/products/bolsa-furla-candy-satchel-jelly-azul-pavone-hlb1_249158.jpg'}
];

export default function ProdutosScreen() {
  const addCarrinho = () => Alert.alert("Feito", "Produto adicionado ao carrinho!");

  return (
    <ScrollView style={styles.container}>
      {produtos.map(item => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.img} />
          <View style={styles.info}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Valor: R$ {item.preco}</Text>
            <Text style={styles.pix}>PIX: R$ {item.pix}</Text>
            <TouchableOpacity style={styles.btn} onPress={addCarrinho}>
              <Text style={{ color: '#fff' }}>Adicionar ao Carrinho</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { 
    flex: 1, padding: 10
 },
  card: { 
    flexDirection: 'row',
     backgroundColor: '#ffffff28',
      marginBottom: 15,
       padding: 10, 
       borderRadius: 8,
        elevation: 3 },
  img: {
     width: 80,
      height: 80,
       borderRadius: 5
     },
  info: { 
    marginLeft: 15,
     flex: 1 
    },
  nome: { 
    fontSize: 18,
     fontWeight: 'bold' 
    },
  pix: { 
    color: 'green', 
    fontWeight: 'bold',
     marginBottom: 5
     },
  btn: {
     backgroundColor: '#e67d227b',
      padding: 8,
       borderRadius: 5,
        alignItems: 'center'
     }
});