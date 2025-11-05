import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import {COLORS} from '../../theme/theme';

const AccountScreen = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      {/* Skip Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.skipButton}>
        <Text style={styles.skipText}>Sign Up Later</Text>
      </TouchableOpacity>

      {/* Logo */}
      <Image
        source={require('../../assets/nxeducationlogo.png')} // Replace with your logo
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Title & Subtitle */}
      <Text style={[styles.title, {color: theme.text}]}>NXeducation</Text>
      <Text style={[styles.subtitle, {color: theme.text}]}>
        Deep insights. Clear decisions.
      </Text>

      {/* Social Login */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Icon name="facebook" size={20} color="#1877F2" />
          <Text style={styles.socialText}>Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* OR Divider */}
      <Text style={[styles.orText, {color: theme.text}]}>or</Text>

      {/* Email Login */}
      <TouchableOpacity
        style={styles.emailButton}
        onPress={() => navigation.navigate('login')}>
        <Text style={styles.emailText}>Login with Email</Text>
      </TouchableOpacity>

      {/* Sign Up CTA */}
      <Text style={[styles.newAccount, {color: theme.text}]}>
        New to NXeducation?
        <Text
          style={styles.signupText}
          onPress={() => navigation.navigate('register')}>
          {' '}
          Create an account
        </Text>
      </Text>

      {/* Terms */}
      <Text style={[styles.terms, {color: theme.text}]}>
        By continuing, you agree to
        <Text style={styles.link} onPress={() => navigation.navigate('Terms')}>
          {' '}
          Terms of Use
        </Text>{' '}
        and
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Privacy')}>
          {' '}
          Privacy Policy
        </Text>
        .
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  skipButton: {
    position: 'absolute',
    top: 40,
    left: 20,
  },
  skipText: {
    fontSize: 14,
    color: COLORS.PRIMARY,
    fontWeight: 'bold',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.75,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    justifyContent: 'center',
    borderRadius: 10,
    elevation: 1,
  },
  socialText: {
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '500',
  },
  orText: {
    marginVertical: 16,
    fontSize: 14,
    opacity: 0.6,
  },
  emailButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  emailText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  newAccount: {
    marginTop: 20,
    fontSize: 14,
  },
  signupText: {
    color: COLORS.PRIMARY,
    fontWeight: 'bold',
  },
  terms: {
    marginTop: 25,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.7,
  },
  link: {
    color: COLORS.PRIMARY,
    fontWeight: 'bold',
  },
});

export default AccountScreen;
