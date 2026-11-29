import React, { useState } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';
import SplashOverlay from './src/components/SplashOverlay';

export default function App() {
  const [mostrarSplash, setMostrarSplash] = useState(true);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <View style={{ flex: 1 }}>
          <StatusBar style="light" backgroundColor="#082C66" />
          <AppNavigator />
          {mostrarSplash ? (
            <SplashOverlay onFinish={() => setMostrarSplash(false)} />
          ) : null}
        </View>
      </SafeAreaProvider>
    </Provider>
  );
}