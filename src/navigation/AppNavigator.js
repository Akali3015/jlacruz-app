import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import BottomTabNavigator from './BottomTabNavigator';
import DetallePedidoScreen from '../screens/DetallePedidoScreen';
import RecuperarClaveScreen from '../screens/RecuperarClaveScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const usuarioActivo = useSelector((state) => state.auth.usuarioActivo);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!usuarioActivo ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="RecuperarClave" component={RecuperarClaveScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
            <Stack.Screen name="DetallePedido" component={DetallePedidoScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}