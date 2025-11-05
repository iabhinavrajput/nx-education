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
import {BackButton, CustomInput} from '../../components';
import {COLORS} from '../../theme/theme';
import showToast from '../../utils/toastService';
import {
  useForgotPasswordMutation,
  useSetNewPasswordMutation,
} from '../../services/auth';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {useTranslation} from 'react-i18next';

const ResetPassword = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const route = useRoute();
  const navigation = useNavigation();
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
      <BackButton />

      <LottieView
        source={require('../../assets/lottie/resetPassword.json')}
        autoPlay
        loop
        style={styles.lottie}
      />
      <Text style={[styles.title, {color: theme.text}]}>
        {t('screens.resetPassword.title')}
      </Text>

      <CustomInput
        icon="lock"
        placeholder="New Password"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
        placeholderTextColor={theme.placeholderText}
        // style={[
        //   styles.input,
        //   {backgroundColor: theme.inputBackground, color: theme.text},
        // ]}
      />

      <CustomInput
        icon="lock"
        placeholder="Confirm New Password"
        secureTextEntry
        value={confirmNewPassword}
        onChangeText={setConfirmNewPassword}
        placeholderTextColor={theme.placeholderText}
        // style={[
        //   styles.input,
        //   {backgroundColor: theme.inputBackground, color: theme.text},
        // ]}
      />

      <TouchableOpacity
        style={[styles.button, isLoading && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator size="small" color="#000" />
        ) : (
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>
              {t('screens.resetPassword.confirm')}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('login')}>
        <Text style={styles.loginBack}>
          {t('screens.resetPassword.backToLogin')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    fontFamily: 'Poppins-Medium',
  },
  input: {
    width: '100%',
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 20,
    fontFamily: 'Poppins-Regular',
  },

  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  forwardIcon: {
    width: 30,
    height: 20,
    tintColor: '#fff',
    marginLeft: 8,
  },
  loginBack: {
    textAlign: 'center',
    color: '#F0597A',
    marginTop: 10,
    fontFamily: 'Poppins-Regular',
  },
  lottie: {
    width: 150,
    height: 116,
    alignSelf: 'center',
    marginBottom: 10,
  },
});
