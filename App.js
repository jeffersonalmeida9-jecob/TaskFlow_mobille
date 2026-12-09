import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider, useAuth } from './src/contextos/AuthContext';
import Login from './src/telas/Login';
import Sobre from './src/telas/sobre';
import Tarefas from './src/telas/Tarefas';

const Stack = createNativeStackNavigator();

function Rotas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {logado ? (
          // Telas acessíveis apenas quando o usuário está logado
          <Stack.Screen 
            name="Tarefas" 
            component={Tarefas} 
            options={{ title: 'Minhas Tarefas' }} 
          />
        ) : (
          // Telas públicas (não logado)
          <>
            <Stack.Screen
              name="Login"
              component={Login}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Sobre"
              component={Sobre}
              options={{
                title: 'Sobre o TaskFlow',
                headerTintColor: '#5d1b9a',
                headerTitleStyle: { fontWeight: 'bold' },
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Rotas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});
