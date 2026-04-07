import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/Home';
import ProdutosScreen from './src/screens/Produtos';
import ContatoScreen from './src/screens/Contato';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Página Início' 
            }} 
          />
        <Stack.Screen 
          name="Produtos" 
          component={ProdutosScreen} 
          />
          <Stack.Screen 
          name="Contato" 
          component={ContatoScreen} 
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
}