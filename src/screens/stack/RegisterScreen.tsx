import React, {useState, useTransition} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';

import {CustomInput} from '../../components';
import {useTheme} from '../../context/ThemeContext';
import {useRegisterMutation} from '../../services/auth';
import showToast from '../../utils/toastService';
import {useTranslation} from 'react-i18next';

const RegisterScreen = () => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const navigation = useNavigation();
  const [step, setStep] = useState(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [register, {isLoading, isError, isSuccess, error}] =
    useRegisterMutation();

  const handleNext = async () => {
    if (step === 1) {
      if (!firstName || !lastName) {
        showToast(
          'error',
          'Missing Information',
          'Please enter your first and last name.',
        );
        return;
      }
    }

    // Step 2 validation (Email, Phone)
    if (step === 2) {
      if (!email || !phone) {
        showToast(
          'error',
          'Missing Information',
          'Please enter your email and phone number.',
        );
        return;
      }
    }

    // Step 3 validation (Password, Confirm Password)
    if (step === 3) {
      if (!password || !confirmPassword) {
        showToast(
          'error',
          'Missing Information',
          'Please enter your password and confirm password.',
        );
        return;
      }
    }

    // Validate that password and confirmPassword match
    if (password !== confirmPassword) {
      showToast('error', 'Password Mismatch', 'Your passwords do not match.');
      return;
    }

    if (step === 3) {
      const userData = {
        firstname: firstName,
        lastname: lastName,
        email,
        mobile_no: phone,
        password,
      };
      console.log('api rewuest', userData);
      try {
        const response = await register(userData).unwrap();
        console.log('Registration Successful:', response); // Log the response

        showToast(
          'success',
          'Registration Successful',
          'You have successfully registered!',
        );
        // Optionally navigate to the next screen
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
        setPassword('');
        setConfirmPassword('');
        navigation.navigate('otpscreen', {email});
      } catch (err) {
        console.error('Registration Failed:', err); // Log error if any
        showToast(
          'error',
          'Registration Failed',
          'An error occurred during registration.',
        );
      }
    } else {
      setStep(prev => prev + 1);
    }
  };

  const renderProgressBar = () => {
    return (
      <View style={styles.progressContainer}>
        <View style={[styles.bar, step >= 1 && styles.activeBar]} />
        <View style={[styles.bar, step >= 2 && styles.activeBar]} />
        <View style={[styles.bar, step === 3 && styles.activeBar]} />
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, {backgroundColor: theme.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {step > 1 && (
        <View style={styles.stepHeader}>
          <TouchableOpacity onPress={() => setStep(prev => prev - 1)}>
            <View style={styles.stepBackCircle}>
              <Image
                source={require('../../assets/icons/backArrow.png')}
                style={styles.stepBackIcon}
              />
            </View>
          </TouchableOpacity>
          <Text style={[styles.stepLabel, {color: theme.text}]}>
            Step {step}
          </Text>
        </View>
      )}

      {renderProgressBar()}

      {step === 1 && (
        <LottieView
          source={require('../../assets/lottie/signUp.json')}
          autoPlay
          loop
          style={styles.lottie}
        />
      )}

      <Text style={[styles.title, {color: theme.text}]}>
        {t('screens.register.signupWith')}{' '}
        <Text style={{color: '#982F53'}}>NX Education</Text>
      </Text>
      <Text style={[styles.subTitle, {color: theme.semiText}]}>
        {t('screens.register.createFreeAccount')}
      </Text>

      {step === 1 && (
        <>
          <Text style={[styles.label, {color: theme.text}]}>
            {' '}
            {t('screens.register.firstName')}
          </Text>
          <CustomInput
            placeholder="John"
            value={firstName}
            onChangeText={setFirstName}
            placeholderTextColor={theme.placeholder}
          />
          <Text style={[styles.label, {color: theme.text}]}>
            {' '}
            {t('screens.register.lastName')}
          </Text>
          <CustomInput
            placeholder="Doe"
            value={lastName}
            onChangeText={setLastName}
            placeholderTextColor={theme.placeholder}
          />
        </>
      )}

      {step === 2 && (
        <>
          <Text style={[styles.label, {color: theme.text}]}>
            {' '}
            {t('screens.register.email')}
          </Text>
          <CustomInput
            placeholder="john@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholderTextColor={theme.placeholder}
          />
          <Text style={[styles.label, {color: theme.text}]}>
            {' '}
            {t('screens.register.phone')}
          </Text>
          <CustomInput
            placeholder="+91"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor={theme.placeholder}
          />
        </>
      )}

      {step === 3 && (
        <>
          <Text style={[styles.label, {color: theme.text}]}>
            {' '}
            {t('screens.register.password')}
          </Text>
          <CustomInput
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor={theme.placeholder}
          />
          <Text style={[styles.label, {color: theme.text}]}>
            {t('screens.register.confirmPassword')}
          </Text>
          <CustomInput
            placeholder="Re-enter password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholderTextColor={theme.placeholder}
          />
        </>
      )}

      <TouchableOpacity
        onPress={handleNext}
        style={styles.buttonWrapper}
        disabled={isLoading} // Disable the button when loading
      >
        <LinearGradient
          colors={['#F0597A', '#982F53']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.button}>
          <View style={styles.buttonContent}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" /> // Show loading spinner
            ) : (
              <>
                <Text style={styles.buttonText}>
                  {step === 3
                    ? t('screens.register.register')
                    : t('screens.register.proceed')}
                </Text>
                <Image
                  source={require('../../assets/icons/forward_arrow.png')}
                  style={styles.forwardIcon}
                />
              </>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={[styles.subTitle, {color: theme.subText}]}>
        {t('screens.register.alreadyHaveAccount')}{' '}
        <Text
          style={styles.loginLink}
          onPress={() => navigation.navigate('login')}>
          {t('screens.register.login')}
        </Text>
      </Text>
      {/* <View style={{marginTop: 2}}>
        <Text style={styles.orText}>or</Text>
        <TouchableOpacity style={styles.googleButton}>
          <Image
            source={require('../../assets/icons/googleLogo.png')}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Signup with Google</Text>
        </TouchableOpacity>
      </View> */}
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginLeft: 20,
    fontSize: 20,
  },
  stepBackCircle: {
    borderRadius: 16,
    backgroundColor: '#F0597A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  stepBackIcon: {
    width: 26,
    height: 26,
    tintColor: '#fff',
  },
  stepLabel: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  bar: {
    width: 80,
    height: 5,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 6,
    borderRadius: 3,
    top: Platform.OS == 'ios' ? -50 : 0,
  },
  activeBar: {
    backgroundColor: '#F0597A',
  },
  lottie: {
    width: 150,
    height: 120,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Poppins-Bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  subTitle: {
    textAlign: 'center',
    fontSize: 14,
    top: 6,
    marginBottom: 2,
    fontFamily: 'Poppins-Regular',
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    marginTop: 16,
    marginBottom: 6,
    fontWeight: 400,
  },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 48,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  buttonWrapper: {
    marginTop: 30,
    marginBottom: 20,
  },
  // button: {
  //   paddingVertical: Platform.OS == 'ios' ? 0 : 14,
  //   borderRadius: 8,
  //   alignItems: 'center',
  //   height: 45,
  //   justifyContent: 'center',
  // },
  // buttonContent: {
  //   flexDirection: 'row',
  //   alignItems: 'center', // already good
  //   justifyContent: 'center',
  //   gap: 6, // for cleaner spacing if supported, else use marginLeft
  // },
  // forwardIcon: {
  //   width: 14, // slightly smaller might look better
  //   height: 14,
  //   marginLeft: 6, // adjust spacing
  //   resizeMode: 'contain',
  //   marginTop: 1, // tweak this if icon is sitting too low
  // },
  // buttonText: {
  //   color: '#fff',
  //   fontSize: 16,
  //   fontWeight: '600',
  //   fontFamily: 'Poppins-SemiBold',
  //   paddingTop: 1, // optional nudge to align better with icon
  // },
  button: {
    paddingVertical: Platform.OS == 'ios' ? 0 : 14,
    borderRadius: 8,
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center', // keep it as is
    justifyContent: 'center',
    gap: 6, // for cleaner spacing if supported
  },
  forwardIcon: {
    width: 14,
    height: 14,
    marginLeft: 6,
    resizeMode: 'contain',
    marginTop: 1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    paddingTop: 1,
    lineHeight: 20, // Add lineHeight to control text alignment better
    textAlignVertical: 'center', // For Android to align text vertically
  },
  orText: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 8,
    color: '#666666',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#333',
    marginTop: 4,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
    fontFamily: 'Poppins-Medium', // ✅ This is already Poppins
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#444',
    fontFamily: 'Poppins-Regular',
  },
  loginLink: {
    color: '#F0597A',
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
  },
});
