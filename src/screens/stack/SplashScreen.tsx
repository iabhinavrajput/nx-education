import React, {useEffect} from 'react';
import {StyleSheet, View, Dimensions, Image} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {useNavigation, StackActions} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import type {RootStackParamList} from '../../types/navigation';
import {fetchUserData} from '../../utils/authUtils'; // Import your fetchUserData function
const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

const ThemeGif = () => {
  const {isDarkMode} = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const checkUserStatus = async () => {
      const userData = await fetchUserData(); // Fetch user data
      if (userData) {
        // If user is logged in, navigate to home
        navigation.dispatch(StackActions.replace('onboardingscreen')); // Replace 'home' with your main screen name
      } else {
        // If user is not logged in, navigate to onboarding
        navigation.dispatch(StackActions.replace('onboardingscreen')); // Replace 'onboardingscreen' with your onboarding screen name
      }
    };

    const timer = setTimeout(() => {
      navigation.dispatch(StackActions.replace('onboardingscreen'));
    }, 5000);

    return () => clearTimeout(timer); // Clean up the timer when the component unmounts
  }, [navigation]);

  const gifSource = isDarkMode
    ? require('../../assets/darkSplashScreen.gif')
    : require('../../assets/lightModeSplashScreen.gif');

  return (
    <View style={styles.container}>
      <Image
        source={gifSource}
        style={styles.gif}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000', // optional: for contrast
  },
  gif: {
    width: screenWidth,
    height: screenHeight,
  },
});

export default ThemeGif;
