import React from 'react';
import 'react-native-reanimated';
import 'react-native-gesture-handler';
import {PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import AuthStackNavigation from '@app/navigation/AuthStackNavigation';

const App = () => {

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <AuthStackNavigation />
        </NavigationContainer>
      </SafeAreaProvider>
    </PaperProvider>
  );
};

export default App;
