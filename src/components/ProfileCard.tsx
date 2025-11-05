import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../context/ThemeContext';
import EditProfileModal from './EditProfileModal';
import {fetchUserData} from '../utils/authUtils';
import {useGetProfileQuery} from '../services/auth';
import {useNavigation} from '@react-navigation/native';

const ProfileCard = () => {
  const {theme} = useTheme();
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const navigation = useNavigation();
  // Use RTK Query to get profile data
  const {
    data: profileData,
    isLoading: isProfileLoading,
    error,
    refetch,
  } = useGetProfileQuery();
  console.log('myprofile', profileData);
  console.log('myprofile', error);
  useEffect(() => {
    if (isUpdated) {
      setIsUpdated(false); // reset for future use
      refetch(); // Refetch the profile after update
    }
  }, [isUpdated, refetch]);
  useEffect(() => {
    if (
      error?.status === 401 &&
      error?.data?.message === 'User not logged in.'
    ) {
      setShowErrorModal(true);
    }
  }, [error]);
  return (
    <>
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor: theme.cardBackground,
            borderColor: theme.cardBorder,
          },
        ]}>
        <View style={styles.profileImageWrapper}>
          <Image
            source={require('../assets/icons/profile.png')}
            style={styles.profileImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.detailsWrapper}>
          {/* Profile Data */}
          <Text style={[styles.nameText, {color: theme.text}]}>
            {profileData?.data?.username || 'Loading...'}
          </Text>
          <Text style={[styles.subText, {color: theme.subText}]}>
            {profileData?.data?.email || 'Loading...'}
          </Text>
          <Text style={[styles.subText, {color: theme.text}]}>
            {profileData?.data?.mobile || 'Loading...'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.editIconWrapper}
          onPress={() => setEditModalVisible(true)}>
          <LinearGradient
            colors={theme.headerGradient}
            style={styles.editCircle}>
            <Image
              source={require('../assets/icons/editIcon.png')}
              style={styles.editIcon}
              resizeMode="contain"
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <EditProfileModal
        isVisible={isEditModalVisible}
        onClose={() => setEditModalVisible(false)}
        onUpdateSuccess={() => setIsUpdated(true)}
        profileData={profileData?.data} // Pass profile data to modal
      />
      <Modal visible={showErrorModal} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalContent,
              {backgroundColor: theme.cardBackground},
            ]}>
            <Text style={[styles.modalTitle, {color: theme.text}]}>
              Session Expired
            </Text>
            <Text style={[styles.modalMessage, {color: theme.subText}]}>
              Your session has expired. Please login again.
            </Text>
            <Pressable
              style={styles.loginButton}
              onPress={() => {
                setShowErrorModal(false);
                navigation.navigate('login'); // Use the actual name from your navigator
              }}>
              <Text style={styles.loginButtonText}>Go to Login</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 0.5,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  profileImageWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 68,
    height: 68,
  },
  detailsWrapper: {
    flex: 1,
    marginLeft: 40,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
    fontFamily: 'Poppins',
  },
  subText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 20,
    fontFamily: 'Poppins',
    letterSpacing: 0.25,
  },
  editIconWrapper: {
    marginLeft: 10,
  },
  editCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    width: 36,
    height: 36,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  loginButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
