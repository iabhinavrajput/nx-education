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
import {useTheme} from '../context/ThemeContext';
import LinearGradient from 'react-native-linear-gradient';
import showToast from '../utils/toastService';
import {useDeleteAccountMutation} from '../services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const {width} = Dimensions.get('window');

interface DeleteAccountModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  isVisible,
  onClose,
}) => {
  const {theme} = useTheme();
  const {t} = useTranslation();

  const navigation = useNavigation();
  const [deleteAccount, {isLoading}] = useDeleteAccountMutation();
  const handleDeletePress = async () => {
    try {
      const res = await deleteAccount().unwrap();

      if (res.status) {
        // ✅ Remove only user-specific keys
        await AsyncStorage.multiRemove(['userData', 'rememberMe']);

        showToast('success', 'Account Deleted', res.message);
        onClose();

        // ✅ Navigate to OnboardingScreen
        navigation.reset({
          index: 0,
          routes: [{name: 'onboardingscreen'}],
        });
      } else {
        showToast('error', 'Failed', res.message || 'Account deletion failed.');
      }
    } catch (error: any) {
      console.log('deleteacounterror', error);
      showToast(
        'error',
        'Error',
        error?.data?.message || 'Something went wrong.',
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
          {t('modals.deleteAccountModal.title')}
        </Text>

        {/* Message */}
        <Text style={[styles.message, {color: theme.subText}]}>
          {t('modals.deleteAccountModal.message')}
        </Text>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.cancelButton,
              {backgroundColor: theme.canceltn, marginRight: 8},
            ]}
            onPress={onClose}>
            <Text style={[styles.cancelButtonText, {color: theme.subText}]}>
              {t('modals.deleteAccountModal.cancel')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{flex: 1}} onPress={handleDeletePress}>
            <LinearGradient
              colors={['#F0597A', '#982F53']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.logoutButton}>
              <Text style={styles.logoutButtonText}>
                {' '}
                {t('modals.deleteAccountModal.delete')}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteAccountModal;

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
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  logoutButtonText: {
    color: 'white',
    fontFamily: 'Poppins-Bold',
    fontWeight: '800',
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
