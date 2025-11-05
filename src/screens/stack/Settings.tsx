import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Modal,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../../theme/theme';
import {sendFeedbackEmail} from '../../utils/emailUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {webinarsApi} from '../../services/webinar';

const SettingsScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {theme, setTheme} = useTheme();
  const [iconAnimation] = useState(new Animated.Value(0));
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  useEffect(() => {
    const checkLoginStatus = async () => {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setIsLoggedIn(true);
      }
    };
    checkLoginStatus();
  }, []);

  const handlePressIn = () => {
    Animated.timing(iconAnimation, {
      toValue: 5,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(iconAnimation, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, {color: theme.text}]}>
            Settings
          </Text>
          <View style={{width: 24}} />
        </View>

        {!isLoggedIn && (
          <>
            <Text style={[styles.sectionTitle, {color: theme.text}]}>
              Account
            </Text>
            <TouchableOpacity style={styles.accountButton}>
              <Text style={[styles.optionText, {color: theme.text}]}>
                Already have Stock Career account?
              </Text>
              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => navigation.navigate('account')}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}>
                <Text style={[styles.loginText, {color: theme.text}]}>
                  Log In / Sign Up
                </Text>
                <Animated.View
                  style={{transform: [{translateX: iconAnimation}]}}>
                  <Icon name="arrow-forward-ios" size={16} color={'#000'} />
                </Animated.View>
              </TouchableOpacity>
            </TouchableOpacity>
          </>
        )}

        <Text style={[styles.sectionTitle, {color: theme.text}]}>
          Appearance
        </Text>
        <TouchableOpacity style={styles.row} onPress={() => setTheme('dark')}>
          <Text style={[styles.optionText, {color: theme.text}]}>
            Dark Mode
          </Text>
          <Icon
            name={theme.mode === 'dark' ? 'check' : 'dark-mode'}
            size={24}
            color={theme.text}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => setTheme('light')}>
          <Text style={[styles.optionText, {color: theme.text}]}>
            Light Mode
          </Text>
          <Icon
            name={theme.mode === 'light' ? 'check' : 'light-mode'}
            size={24}
            color={theme.text}
          />
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, {color: theme.text}]}>Support</Text>
        <TouchableOpacity style={styles.row}>
          <Text style={[styles.optionText, {color: theme.text}]}>
            Learner Help Center
          </Text>
          <Icon name="help-outline" size={24} color={theme.text} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={sendFeedbackEmail}>
          <Text style={[styles.optionText, {color: theme.text}]}>
            Report an Issue
          </Text>
          <Icon name="error-outline" size={24} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, {color: theme.text}]}>Legal</Text>
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('myprofile')}>
          <Text style={[styles.optionText, {color: theme.text}]}>
            Privacy Policy
          </Text>
          <Icon name="description" size={24} color={theme.text} />
        </TouchableOpacity>

        {isLoggedIn && (
          <TouchableOpacity
            style={[
              styles.logoutButton,
              {backgroundColor: theme.mode === 'dark' ? '#2a2a2a' : '#f0f0f0'},
            ]}
            onPress={() => setLogoutModalVisible(true)}>
            <Icon name="power-settings-new" size={20} color={COLORS.PRIMARY} />
            <Text
              style={[
                styles.logoutText,
                {color: theme.mode === 'dark' ? '#fff' : '#000'},
              ]}>
              Log Out
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* ✅ Logout Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalBox,
              {backgroundColor: theme.mode === 'dark' ? '#1c1c1e' : '#fff'},
            ]}>
            <Text style={[styles.modalTitle, {color: theme.text}]}>
              Log out of your account?
            </Text>

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalBtn, {backgroundColor: '#ccc'}]}
                onPress={() => setLogoutModalVisible(false)}>
                <Text style={[styles.modalBtnText, {color: '#000'}]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, {backgroundColor: COLORS.PRIMARY}]}
                onPress={async () => {
                  await AsyncStorage.removeItem('userData');
                  dispatch(webinarsApi.util.resetApiState());
                  setIsLoggedIn(false);
                  setLogoutModalVisible(false);
                  navigation.navigate('parent'); // Change if needed
                }}>
                <Text style={[styles.modalBtnText, {color: '#fff'}]}>
                  Log Out
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  accountButton: {
    flexDirection: 'column',
    paddingVertical: 10,
    marginBottom: 10,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  loginText: {
    color: '#000',
    fontSize: 16,
    marginRight: 8,
    fontWeight: 'bold',
  },
  optionText: {
    fontSize: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 30,
    borderRadius: 10,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    width: '100%',
  },
  logoutText: {
    fontSize: 16,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  // ✅ Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  modalBox: {
    width: '100%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },

  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.7,
  },

  modalButtonContainer: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    justifyContent: 'space-between',
  },

  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  modalBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
