import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import {useGetProfileQuery, useLoginMutation} from '../../services/auth';
import showToast from '../../utils/toastService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CustomInput} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTranslation} from 'react-i18next';

type FormField = 'email' | 'password';

const {width, height} = Dimensions.get('window'); // Screen dimensions
const BUTTON_HEIGHT = Math.max(height * 0.06, 48); // Responsive but minimum 48

const LoginScreen = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const {t} = useTranslation();

  const [formData, setFormData] = useState({email: '', password: ''});
  const [checkingUser, setCheckingUser] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [login, {isLoading}] = useLoginMutation();

  useEffect(() => {
    const checkUser = async () => {
      const storedUser = await AsyncStorage.getItem('userData');
      const remember = await AsyncStorage.getItem('rememberMe');

      if (storedUser) {
        navigation.replace('parent');
      } else {
        setRememberMe(remember === 'true');
        setCheckingUser(false);
      }
    };

    checkUser();
  }, []);

  const handleInputChange = (field: FormField, value: string) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleLogin = async () => {
    try {
      const response = await login(formData).unwrap();
      if (response?.access_token) {
        const expiryTime = new Date().getTime() + 7 * 24 * 60 * 60 * 1000;
        const userData = {...response, tokenExpiry: expiryTime};
        await AsyncStorage.setItem('userData', JSON.stringify(userData));

        showToast('success', 'Success', response.message || 'Login successful');

        navigation.reset({
          index: 0,
          routes: [{name: 'parent'}],
        });
      } else {
        showToast('error', 'Error', 'Invalid credentials');
      }
    } catch (error) {
      const errorMessage = error.data?.[0] || 'Login failed. Please try again.';
      showToast('error', 'Error', errorMessage);
    }
  };

  if (checkingUser) {
    return (
      <View
        style={[
          styles.container,
          {backgroundColor: theme.background, justifyContent: 'center'},
        ]}>
        <ActivityIndicator size="large" color="#982F53" />
      </View>
    );
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={[
              styles.container,
              {backgroundColor: theme.background, paddingBottom: 20},
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <LottieView
              source={require('../../assets/lottie/loginScreen.json')}
              autoPlay
              loop
              style={[
                styles.logo,
                {
                  width: width * 0.7,
                  height: width * 0.4,
                },
              ]}
            />

            <Text style={[styles.title, {color: theme.text}]}>
              {t('screens.login.title')}{' '}
              <Text style={{color: '#ad395d', fontWeight: '600'}}>
                NX Education
              </Text>
            </Text>

            <Text style={[styles.subTitle, {color: theme.text}]}>
              {t('screens.login.welcomeBack')}{' '}
            </Text>

            <Text style={[styles.label, {color: theme.text}]}>
              {' '}
              {t('screens.login.label.email')}
            </Text>
            <View style={{marginBottom: 16}}>
              <CustomInput
                placeholder="example@gmail.com"
                keyboardType="email-address"
                value={formData.email}
                onChangeText={text => handleInputChange('email', text)}
                placeholderTextColor={theme.placeholderText}
              />
            </View>

            <Text style={[styles.label, {color: theme.text}]}>
              {' '}
              {t('screens.login.label.password')}
            </Text>
            <View style={{marginBottom: 16}}>
              <CustomInput
                placeholder="Enter Password"
                secureTextEntry={!showPassword}
                value={formData.password}
                onChangeText={text => handleInputChange('password', text)}
                placeholderTextColor={theme.placeholderText}
                rightIcon={showPassword ? 'eye-off' : 'eye'}
                onRightIconPress={() => setShowPassword(prev => !prev)}
              />
            </View>

            <View style={styles.rememberMeContainer}>
              <TouchableOpacity
                onPress={() => setRememberMe(prev => !prev)}
                style={[
                  styles.checkbox,
                  {
                    borderColor: theme.text,
                    backgroundColor: rememberMe ? '#982F53' : 'transparent',
                  },
                ]}>
                {rememberMe && <Icon name="check" size={16} color="#fff" />}
              </TouchableOpacity>
              <Text style={[styles.rememberMeText, {color: theme.text}]}>
                {t('screens.login.label.rememberMe')}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('forgotpassword')}>
              <Text style={styles.forgotPassword}>
                {' '}
                {t('screens.login.forgotPassword')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogin} disabled={isLoading}>
              <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                colors={['#F0597A', '#982F53']}
                style={[
                  styles.loginButton,
                  {height: BUTTON_HEIGHT},
                  isLoading && styles.disabledButton,
                ]}>
                {isLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.loginText}>
                    {' '}
                    {t('screens.login.login')}
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <Text style={[styles.signupText, {color: theme.text}]}>
              {t('screens.login.noAccount')}{' '}
              <Text
                style={[styles.signupLink, {fontFamily: 'Poppins-Bold'}]}
                onPress={() => navigation.navigate('register')}>
                {t('screens.login.signUp')}
              </Text>
            </Text>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  logo: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    marginBottom: 8,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    justifyContent: 'flex-start',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rememberMeText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
  },
  forgotPassword: {
    textAlign: 'right',
    marginBottom: 15,
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
    color: '#F0597A',
  },
  loginButton: {
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 20,
    paddingVertical: Platform.OS == 'ios' ? 0 : 10,
    borderRadius: 8,
    alignItems: 'center',

    justifyContent: 'center',
    marginTop: 10,
    minWidth: 180,
  },
  loginText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
  signupText: {
    marginTop: 15,
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
  },
  signupLink: {
    color: '#F0597A',
  },
});

export default LoginScreen;
