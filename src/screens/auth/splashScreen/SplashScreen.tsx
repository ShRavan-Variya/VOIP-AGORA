import React, {useEffect} from 'react';
import {StatusBar, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Constants} from '@app/constants';
import styles from './styles';

const SplashScreen = (props: any) => {

  useEffect(() => {
    setTimeout(async () => {
      props.navigation.reset({
        index: 0,
        routes: [{name: Constants.SCREEN_STACK_NAVIGATION}],
      });
    }, 1500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <StatusBar hidden />
      <SafeAreaView style={styles.viewMainContainer}>
        <View style={styles.container}>
          <Text style={styles.textTitle}>{'VOIP - AGORA'}</Text>
        </View>
      </SafeAreaView>
    </>
  );
};

export default SplashScreen;
