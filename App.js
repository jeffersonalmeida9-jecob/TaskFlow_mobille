
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './src/telas/Login';
import Sobre from './src/telas/sobre';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen
                        name="Login"
                        component={Login}
                        options={{
                            headerShown: false,
                        }}
                    />

                    <Stack.Screen
                        name="Sobre"
                        component={Sobre}
                        options={{
                            title: 'Sobre o TaskFlow',
                            headerTintColor: '#5d1b9a',
                            headerTitleStyle: {
                                fontWeight: 'bold',
                            },
                        }}
                    />
                </Stack.Navigator>
            </NavigationContainer>

            <StatusBar style="dark" />
        </SafeAreaProvider>
    );
}
