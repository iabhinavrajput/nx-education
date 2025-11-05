import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../context/ThemeContext';
import LinearGradient from 'react-native-linear-gradient';
import showToast from '../utils/toastService';
import {useTranslation} from 'react-i18next';

const {width} = Dimensions.get('window');

interface LogoutConfirmationModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const LogoutConfirmationModal: React.FC<LogoutConfirmationModalProps> = ({
  isVisible,
  onClose,
}) => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const {t} = useTranslation();

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      showToast(
        'success',
        'Logged Out',
        'You have been successfully logged out.',
      );
      onClose();
      navigation.reset({
        index: 0,
        routes: [{name: 'onboardingscreen'}], // Update screen name as per your route
      });
    } catch (error) {
      console.error('Error clearing AsyncStorage during logout:', error);
      showToast(
        'error',
        'Logout Failed',
        'Something went wrong while logging out.',
      );
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      backdropTransitionOutTiming={0}
      animationIn="fadeInUp"
      animationOut="fadeOutDown">
      <View style={[styles.container, {backgroundColor: theme.cardBackground}]}>
        {/* Close Button */}
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Image
            source={
              theme.mode === 'light'
                ? require('../assets/icons/lightCross.png')
                : require('../assets/icons/darkCross.png')
            }
            style={styles.closeIcon}
          />
        </TouchableOpacity>

        {/* Title */}
        <Text style={[styles.title, {color: theme.text}]}>
          {' '}
          {t('modals.logoutModal.title')}
        </Text>

        {/* Message */}
        <Text style={[styles.message, {color: theme.subText}]}>
          {t('modals.logoutModal.message')}
        </Text>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={{flex: 1}} onPress={handleLogout}>
            <LinearGradient
              colors={['#F0597A', '#982F53']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.logoutButton}>
              <Text style={styles.logoutButtonText}>
                {' '}
                {t('modals.logoutModal.logout')}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cancelButton, {backgroundColor: theme.canceltn}]}
            onPress={onClose}>
            <Text style={[styles.cancelButtonText, {color: theme.subText}]}>
              {t('modals.logoutModal.cancel')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutConfirmationModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  container: {
    width: width * 0.85,
    borderRadius: 20,
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
  },
  closeIcon: {
    width: 15,
    height: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    fontFamily: 'Poppins',

    marginTop: 16,
  },
  message: {
    fontSize: 18,
    fontFamily: 'Poppins',

    marginTop: 12,
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logoutButton: {
    flex: 1,
    backgroundColor: 'linear-gradient(90deg, #d72c6c 0%, #9044d8 100%)', // Simulate gradient manually with View or use libraries like expo-linear-gradient

    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  logoutButtonText: {
    color: 'white',
    fontFamily: 'Poppins',
    fontWeight: '600',
    fontSize: 14,
  },
  cancelButton: {
    flex: 1,

    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 8,
  },
  cancelButtonText: {
    fontFamily: 'Poppins',
    fontWeight: '600',
    fontSize: 14,
  },
});
