import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import AppNavigator from './src/AppNavigator';
import {Provider} from 'react-redux';
import {ThemeProvider} from './src/context/ThemeContext';
import Toast from 'react-native-toast-message';
import {store} from './src/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  NavigationContainerRef,
  createNavigationContainerRef,
} from '@react-navigation/native';
import showToast from './src/utils/toastService';
import {SafeAreaProvider} from 'react-native-safe-area-context'; // ⬅️ Import this
import i18n from './src/localizations/i18n';

export const navigationRef = createNavigationContainerRef();

const App = () => {
  const [isLanguageInitialized, setIsLanguageInitialized] = useState(false);

  // Language setup
  useEffect(() => {
    const initializeLanguage = async () => {
      const storedLang = await AsyncStorage.getItem('settings.lang');
      const languageToUse = storedLang || 'en'; // Default to 'en'
      await i18n.changeLanguage(languageToUse);

      // If no language was set before, save default
      if (!storedLang) {
        await AsyncStorage.setItem('settings.lang', 'en');
      }

      setIsLanguageInitialized(true); // Mark as ready
    };

    initializeLanguage();
  }, []);
  useEffect(() => {
    const checkTokenExpiry = async () => {
      const userData = await AsyncStorage.getItem('userData');

      console.log('userData app js', userData);
      if (userData) {
        const parsedData = JSON.parse(userData);
        const currentTime = new Date().getTime();
        if (parsedData.tokenExpiry && currentTime > parsedData.tokenExpiry) {
          await AsyncStorage.removeItem('userData');
          showToast('info', 'Session Expired', 'Please login again');
          setTimeout(() => {
            if (navigationRef.isReady()) {
              navigationRef.navigate('login');
            }
          }, 2000);
        }
      }
    };

    checkTokenExpiry();
  }, []);
  if (!isLanguageInitialized) {
    return null; // or a loading spinner
  }
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppNavigator navigationRef={navigationRef} />
        </ThemeProvider>

        <Toast />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {},
});
