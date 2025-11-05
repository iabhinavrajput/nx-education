import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  Image,
  Platform,
} from 'react-native';

import {useTheme} from '../../context/ThemeContext';
import {useVerifyOtpMutation} from '../../services/auth';
import showToast from '../../utils/toastService';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {BackButton} from '../../components';
import {useNavigation, useRoute} from '@react-navigation/native';

const OtpScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {theme} = useTheme();

  // Extract email from route params
  const email = route.params?.email || ''; // Default to empty string if no email is passed
  console.log('email', email);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const inputRefs = useRef<TextInput[]>([]);
  const [verifyOtp, {isLoading}] = useVerifyOtpMutation();

  const handleChangeOtp = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (index === 5) Keyboard.dismiss();
  };

  const handleSubmit = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6 || !email) {
      showToast('error', 'Validation Error', 'Please enter email and full OTP');
      return;
    }

    try {
      const response = await verifyOtp({email, otp: enteredOtp}).unwrap();
      console.log('responseotp', response);
      showToast('success', 'Verified', 'OTP Verified Successfully!');
      console.log('OTP Verified:', response);
      navigation.navigate('login');
    } catch (error: any) {
      console.error('OTP Verification Failed:', error);
      showToast('error', 'Failed', 'Invalid OTP. Please try again.');
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <BackButton />
      <LottieView
        source={require('../../assets/lottie/verifyOtp.json')}
        autoPlay
        loop
        style={styles.lottie}
      />
      <Text style={[styles.title, {color: theme.text}]}>Verify OTP</Text>
      <Text style={[styles.subTitle, {color: theme.subText}]}>
        Enter the 6-digit code sent to your email address.
      </Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (inputRefs.current[index] = ref!)}
            style={[
              styles.otpInput,
              {
                borderColor: theme.border,
                color: theme.text,
                backgroundColor: theme.inputBackground,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChangeOtp(text, index)}
            autoFocus={index === 0} // Automatically focus on the first input field
          />
        ))}
      </View>

      <TouchableOpacity onPress={handleSubmit} disabled={isLoading}>
        <LinearGradient
          style={styles.button}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          colors={['#F0597A', '#982F53']}>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>
              {isLoading ? 'Verifying...' : 'Verify'}
            </Text>
            <Image
              source={require('../../assets/icons/forward_arrow.png')}
              style={styles.forwardIcon}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    marginBottom: 24,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 30,
  },
  otpInput: {
    borderWidth: 1,
    borderRadius: 6,
    width: 50,
    height: 56,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  button: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingVertical: Platform.OS == 'ios' ? 0 : 10,
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 0,

    height: Platform.OS === 'ios' ? 40 : undefined,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  forwardIcon: {
    width: 15,
    height: 15,
    tintColor: '#fff',
    marginLeft: 8,
    resizeMode: 'contain',
  },
  lottie: {
    width: 150,
    height: 116,
    alignSelf: 'center',
    marginBottom: 10,
  },
});
