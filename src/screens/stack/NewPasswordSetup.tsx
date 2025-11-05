import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import {CustomInput} from '../../components';
import {COLORS} from '../../theme/theme';
import showToast from '../../utils/toastService';
import {useSetNewPasswordMutation} from '../../services/auth';

const SetNewPasswordScreen = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const route = useRoute();

  // Extract OTP and email from route params
  const {email, otp} = route.params as {email: string; otp: string};

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [setNewPasswordApi, {isLoading}] = useSetNewPasswordMutation();

  const handleSubmit = async () => {
    if (!otp || !newPassword || !confirmNewPassword) {
      showToast('error', 'Error', 'Please fill in all fields.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      showToast('error', 'Error', 'Passwords do not match.');
      return;
    }

    try {
      const response = await setNewPasswordApi({
        email,
        otp, // Send OTP from route params
        new_password: newPassword,
      }).unwrap();

      showToast('success', 'Success', response.message);
      setTimeout(() => {
        navigation.navigate('login');
      }, 2000);
    } catch (error: any) {
      const errorMessage =
        error?.data?.message || error?.data?.[0] || 'Something went wrong.';
      showToast('error', 'Error', errorMessage);
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <Image
        source={require('../../assets/nxeducationlogo.png')}
        style={styles.logo}
      />

      <Text style={[styles.title, {color: theme.text}]}>Reset Password</Text>

      <CustomInput
        icon="lock"
        placeholder="New Password"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
        placeholderTextColor={theme.placeholderText}
        style={[
          styles.input,
          {backgroundColor: theme.inputBackground, color: theme.text},
        ]}
      />

      <CustomInput
        icon="lock"
        placeholder="Confirm New Password"
        secureTextEntry
        value={confirmNewPassword}
        onChangeText={setConfirmNewPassword}
        placeholderTextColor={theme.placeholderText}
        style={[
          styles.input,
          {backgroundColor: theme.inputBackground, color: theme.text},
        ]}
      />

      <TouchableOpacity
        style={[styles.button, isLoading && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator size="small" color="#000" />
        ) : (
          <Text style={styles.buttonText}>Set Password</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
});

export default SetNewPasswordScreen;
