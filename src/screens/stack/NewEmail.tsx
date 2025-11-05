import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import CustomInput from '../../components/CustomInput';
import GradientHeader from '../../components/GradientHeader';
import LinearGradient from 'react-native-linear-gradient';
import showToast from '../../utils/toastService';
import {useUpdateEmailMutation} from '../../services/auth';
// import the mutation

const NewEmail: React.FC = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [updateEmail, {isLoading}] = useUpdateEmailMutation(); // include isLoading state

  const handleProcess = async () => {
    if (email) {
      try {
        // Call the API and get the response
        const response = await updateEmail({new_email: email}).unwrap();
        console.log('Email update response:', response); // 🔍 Log the response

        showToast(
          'success',
          'Success',
          'OTP sent to the new email for verification',
        );
        navigation.navigate('newemailotp', {email});
      } catch (error) {
        console.error('Email update error:', error); // 🔍 Log the error
        showToast(
          'error',
          'Error',
          'Failed to update email. Please try again.',
        );
      }
    } else {
      showToast('error', 'Error', 'Please enter a valid email');
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <GradientHeader title="Email Update" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, {color: theme.text}]}>Enter New Email</Text>

        <CustomInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          icon="email"
          keyboardType="email-address"
        />

        <TouchableOpacity onPress={handleProcess} disabled={isLoading}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            colors={['#F0597A', '#982F53']}
            style={[styles.processButton, isLoading && {opacity: 0.6}]}>
            <Text style={styles.processButtonText}>
              {isLoading ? 'Processing...' : 'Proceed'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default NewEmail;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    marginBottom: 8,
  },
  processButton: {
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  processButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
  },
});
