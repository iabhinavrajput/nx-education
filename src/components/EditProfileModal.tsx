import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import Modal from 'react-native-modal';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../context/ThemeContext';
import ThemedInput from './form/ThemedInput';
import {useUpdateProfileMutation} from '../services/auth';
import showToast from '../utils/toastService';
import {useNavigation} from '@react-navigation/native';

const {width} = Dimensions.get('window');

interface EditProfileModalProps {
  isVisible: boolean;
  onClose: () => void;
  onUpdateSuccess: () => void;
  profileData: any; // Pass profile data prop here
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isVisible,
  onClose,
  onUpdateSuccess,
  profileData,
}) => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [updateProfile, {isLoading}] = useUpdateProfileMutation();

  const crossIcon =
    theme.mode === 'dark'
      ? require('../assets/icons/darkCross.png')
      : require('../assets/icons/lightCross.png');

  useEffect(() => {
    if (isVisible && profileData) {
      setFirstName(profileData.firstname || '');
      setLastName(profileData.lastname || '');
      setPhone(profileData.mobile || '');
      setEmail(profileData.email || '');
    }
  }, [isVisible, profileData]);

  const handleSave = async () => {
    try {
      const updatedProfileData = {
        firstname: firstName,
        lastname: lastName,
        mobile: phone,
      };

      const response = await updateProfile(updatedProfileData).unwrap();

      if (response && response.message) {
        showToast('success', 'Success', response.message);
        onUpdateSuccess(); // Trigger the refetch and close the modal
        onClose(); // Close the modal after the update
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      showToast(
        'error',
        'Error',
        'Failed to update profile. Please try again.',
      );
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropTransitionInTiming={500}
      backdropTransitionOutTiming={500}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
        style={{flex: 1, justifyContent: 'flex-end'}}>
        <View
          style={[
            styles.innerContainer,
            {backgroundColor: theme.cardBackground},
          ]}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.crossButton} onPress={onClose}>
              <Image source={crossIcon} style={styles.crossIcon} />
            </TouchableOpacity>

            <Text style={[styles.heading, {color: theme.text}]}>
              Edit Profile
            </Text>

            <ThemedInput
              label="First Name"
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter your first name"
            />
            <ThemedInput
              label="Last Name"
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter your last name"
            />
            <ThemedInput
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
            />
            <View
              style={[
                styles.emailContainer,
                {backgroundColor: theme.background},
              ]}>
              <Text style={[styles.emailText, {color: theme.subText}]}>
                Email: {email}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('newemail')}>
                {' '}
                {/* Navigate to NewEmail screen */}
                <Text style={[styles.updateEmailText, {color: theme.primary}]}>
                  Update Email
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{flex: 1}} />
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={handleSave}
              disabled={isLoading}>
              <LinearGradient
                colors={['#F0597A', '#982F53']}
                style={styles.button}>
                <Text
                  style={[
                    styles.buttonText,
                    {color: theme.mode === 'dark' ? '#FFFFFF' : '#fff'},
                  ]}>
                  {isLoading ? 'Saving...' : 'Save Details'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default EditProfileModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  innerContainer: {
    width: width,
    maxHeight: '90%',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 30,
  },
  scroll: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  crossButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    zIndex: 1,
  },
  crossIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Poppins',
    marginBottom: 32,
  },
  buttonContainer: {
    marginTop: 16,
    width: 343,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Poppins',
    fontWeight: '500',
  },
  emailContainer: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,

    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  emailText: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    marginBottom: 8,
  },
  updateEmailText: {
    fontSize: 14,
    fontFamily: 'Poppins',
    textDecorationLine: 'underline',
    marginTop: 8,
  },
});
