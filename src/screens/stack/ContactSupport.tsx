import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {GradientHeader, CustomInput} from '../../components';
import {useTheme} from '../../context/ThemeContext';
import showToast from '../../utils/toastService';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSubmitSupportQueryMutation} from '../../services/auth';
import {useTranslation} from 'react-i18next';

const MyProfileScreen: React.FC = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const [submitSupportQuery, {isLoading: isSubmitting, isError, data, error}] =
    useSubmitSupportQueryMutation();

  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          const parsedData = JSON.parse(userData);
          setUserId(parsedData?.user_id);
        }
      } catch (error) {
        showToast('error', 'Error', 'Failed to retrieve user ID');
      }
    };

    fetchUserId();
  }, []);

  const handleMessageChange = (text: string) => {
    setMessage(text);
  };

  const handleSubmit = async () => {
    if (message.trim() === '') {
      showToast('error', 'Error', 'Message cannot be empty');
      return;
    }

    if (!userId) {
      showToast('error', 'Error', 'User not identified');
      return;
    }

    try {
      setIsLoading(true);

      const response = await submitSupportQuery({
        user_id: userId,
        query: message,
      });

      if (response?.data) {
        showToast('success', 'Success', 'Your message has been sent!');
        setMessage('');
      } else {
        showToast(
          'error',
          'Error',
          'Failed to send your message. Please try again.',
        );
      }
      console.log('API Response:', response);
    } catch (error) {
      showToast(
        'error',
        'Error',
        'Failed to send your message. Please try again.',
      );
      console.error('API Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.contactSupport')} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.label, {color: theme.text}]}>
          {t('yourMessage')}
        </Text>

        <View style={{marginBottom: 16}}>
          <CustomInput
            placeholder="Type your message here"
            multiline
            numberOfLines={6}
            value={message}
            onChangeText={handleMessageChange}
            style={{
              height: 150,
              padding: 12,
              textAlignVertical: 'top',
            }}
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isLoading || isSubmitting}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            colors={['#F0597A', '#982F53']}
            style={[
              styles.submitButton,
              {height: 48},
              (isLoading || isSubmitting) && styles.disabledButton,
            ]}>
            {isLoading || isSubmitting ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.submitText}>{t('submit')}</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default MyProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    marginBottom: 8,
  },
  submitButton: {
    paddingHorizontal: Platform.OS === 'ios' ? 0 : 20,
    paddingVertical: Platform.OS === 'ios' ? 0 : 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    minWidth: 180,
  },
  submitText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
