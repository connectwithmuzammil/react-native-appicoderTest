/**
 * App.tsx — root of the app
 */
import React from 'react';
import { StatusBar, useColorScheme,View,Text, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
// import { store, persistor } from './src/store/store';
import { PersistGate } from 'redux-persist/integration/react';
import AppNavigator from './src/navigation/AppNavigator';
import { store , persistor} from './src/store/store';
import useNetworkStatus from './src/hooks/useNetworkStatus';


function App(): JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
 const isOnline = useNetworkStatus(); 
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
           <View style={[styles.banner, { backgroundColor: isOnline ? '#4CAF50' : '#FF3B30' }]}>
            <Text style={styles.bannerText}>{isOnline ? ' Online' : ' Offline'}</Text>
          </View>

          <AppNavigator />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  bannerText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default App;
