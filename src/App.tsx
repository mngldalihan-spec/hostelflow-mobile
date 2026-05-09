import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { I18nextProvider } from 'react-i18next';

import i18n from './i18n';
import { Colors } from '@constants/colors';
import { AppNavigator } from '@navigation/AppNavigator';
import { initializeFirebase } from '@services/firebase';
import { useAuth, useLanguage } from '@hooks';

export default function App() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const bgColor = isDark ? Colors.darkBg : Colors.lightBg;
  const statusBarStyle = isDark ? 'light-content' : 'dark-content';

  const [firebaseInitialized, setFirebaseInitialized] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  // Initialize Firebase and language on app start
  useEffect(() => {
    const initialize = async () => {
      try {
        // Initialize Firebase
        initializeFirebase();
        setFirebaseInitialized(true);
      } catch (error) {
        console.error('Initialization error:', error);
        setInitError(error instanceof Error ? error.message : 'Initialization failed');
      }
    };

    initialize();
  }, []);

  const handleLanguageSelected = (language: string) => {
    setSelectedLanguage(language);
  };

  const handleLoginSuccess = () => {
    // TODO: Update auth state
    console.log('Login successful - navigate to main app');
  };

  if (!firebaseInitialized) {
    return (
      <View style={{ flex: 1, backgroundColor: bgColor }} />
    );
  }

  return (
    <I18nextProvider i18n={i18n}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <StatusBar barStyle={statusBarStyle} backgroundColor={bgColor} />
          <AppNavigator
            isLoggedIn={false}
            userRole={null}
            onLanguageSelected={handleLanguageSelected}
            onLoginSuccess={handleLoginSuccess}
          />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </I18nextProvider>
  );
}
