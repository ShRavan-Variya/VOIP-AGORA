import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Constants} from '@app/constants';
import {HomeScreen} from '@app/screens';
import Theme from '@app/theme/Theme';

const Stack = createNativeStackNavigator();

const ScreenStackNavigation = () => {

  return (
    <>
      <StatusBar backgroundColor={Theme.colors.appColor} barStyle={'light-content'} hidden={false} />
      <SafeAreaView style={styles.viewMainContainer}>
        <Stack.Navigator initialRouteName={Constants.HOME_SCREEN}>
          <Stack.Screen
            name={Constants.HOME_SCREEN}
            component={HomeScreen}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  viewMainContainer: {
    height: '100%',
    width: '100%',
    backgroundColor: Theme.colors.appColor,
  },
});

export default ScreenStackNavigation;
