import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import {BackButton, CustomInput} from '../../components';
import {COLORS} from '../../theme/theme';
import showToast from '../../utils/toastService';
import {useForgotPasswordMutation} from '../../services/auth';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {useTranslation} from 'react-i18next';

const ForgotPasswordScreen = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [forgotPassword, {isLoading}] = useForgotPasswordMutation();
  const {t} = useTranslation();
  const handleForgotPassword = async () => {
    if (!email) {
      showToast('error', 'Error', 'Please enter a valid email.');
      return;
    }

    try {
      const response = await forgotPassword({email}).unwrap();

      console.log('forgotPasswordResponse', response);
      showToast('success', 'Success', response.message);

      // Navigate to OTP screen AFTER successful API
      setTimeout(() => {
        navigation.navigate('forgotpasswordotp', {email}); // ✅ Pass email here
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
        source={require('../../assets/lottie/forgotpassword.json')}
        autoPlay
        loop
        style={styles.lottie}
      />
      <Text style={[styles.title, {color: theme.text}]}>
        {' '}
        {t('screens.forgot.title')}
      </Text>
      <Text style={[styles.subTitle, {color: theme.subText || theme.text}]}>
        {t('screens.forgot.subtitle')}
      </Text>

      <Text style={[styles.label, {color: theme.text}]}>
        {t('screens.forgot.emailLabel')}
      </Text>
      <CustomInput
        placeholder="example@gmail.com"
        keyboardType="email-address"
        value={email}
        onChangeText={text => setEmail(text)}
        placeholderTextColor={theme.placeholderText}
      />

      <TouchableOpacity onPress={handleForgotPassword} disabled={isLoading}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          colors={['#F0597A', '#982F53']}
          style={[styles.button, isLoading && styles.disabledButton]}>
          {isLoading ? (
            <ActivityIndicator size="small" color="#000" />
          ) : (
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>
                {t('screens.forgot.continue')}
              </Text>
              <Image
                source={require('../../assets/icons/forward_arrow.png')}
                style={styles.forwardIcon}
              />
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('login')}>
        <Text style={styles.loginBack}> {t('screens.forgot.backToLogin')}</Text>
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
  lottie: {
    width: 150,
    height: 116,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    marginBottom: 8,
    textAlign: 'center',
  },
  subTitle: {
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 30,
  },
  label: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    fontFamily: 'Poppins-Regular',
    width: '100%',
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 20,
  },

  disabledButton: {
    backgroundColor: '#ccc',
  },
  button: {
    marginTop: 16,
    marginBottom: 12,

    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Platform.OS == 'ios' ? 0 : 10,
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 0,

    height: Platform.OS === 'ios' ? 40 : undefined,
  },

  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  forwardIcon: {
    width: 15,
    height: 15,
    tintColor: '#fff',
    marginLeft: 8,
    resizeMode: 'contain',
  },

  buttonText: {
    fontFamily: 'Poppins-Bold',
    color: '#fff',
    fontSize: 16,
  },

  loginBack: {
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    color: '#F0597A',
    marginTop: 10,
  },
});

export default ForgotPasswordScreen;
