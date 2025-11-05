import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import BottomNavigator from '../bottom/BottomNavigator';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader} from '../../components';
import {useGetProfileQuery} from '../../services/auth';
import showToast from '../../utils/toastService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ParentScreen = () => {
  const navigation = useNavigation();
  const {
    data: profileData,
    isLoading: isProfileLoading,
    error,
    refetch,
  } = useGetProfileQuery();

  console.log('error', error);
  const {theme} = useTheme();
  const [currentTab, setCurrentTab] = useState('home');
  useEffect(() => {
    const handleUnauthorized = async () => {
      if (
        error?.status === 401 &&
        error?.data?.message === 'User not logged in.'
      ) {
        // Clear local storage
        await AsyncStorage.removeItem('userData');
        await AsyncStorage.removeItem('rememberMe');

        showToast('info', 'Session Expired', 'Please log in again');

        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{name: 'login'}], // 👈 match this with the route name in your navigator
          });
        }, 2000);
      }
    };

    handleUnauthorized();
  }, [error, navigation]);

  const navigateToSettings = () => {
    navigation.navigate('settings' as never);
  };

  return (
    <View style={[styles.container, {backgroundColor: '#000'}]}>
      {/* StatusBar settings */}
      <StatusBar barStyle="dark-content" backgroundColor={theme.background} />

      <BottomNavigator currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </View>
  );
};

export default ParentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  iconWrapper: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
  },
});
