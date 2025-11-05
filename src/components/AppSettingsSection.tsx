import React, {useState} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {useNavigation} from '@react-navigation/native';

import ThemeSelectorModal from './ThemeSelectorModal';
import LogoutConfirmationModal from './LogoutConfirmationModal';
import DeleteAccountModal from './DeleteAccountModal';
import LanguageSelectorModal from './LanguageSelectorModal';
import {useTranslation} from 'react-i18next';

const AppSettingsSection = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const {t} = useTranslation();
  const [isThemeModalVisible, setThemeModalVisible] = useState(false);
  const [isLogoutModalVisible, setLogoutModalVisible] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLanguageModalVisible, setLanguageModalVisible] = useState(false);

  const infoItems = [
    {
      icon: require('../assets/icons/theme.png'),
      title: t('appSettings.theme.title'),
      description: t('appSettings.theme.description'),
      onPress: () => setThemeModalVisible(true),
    },
    {
      icon: require('../assets/icons/language.png'),
      title: t('appSettings.language.title'),
      description: t('appSettings.language.description'),
      onPress: () => setLanguageModalVisible(true),
    },
    {
      icon: require('../assets/icons/logout.png'),
      title: t('appSettings.logout.title'),
      description: t('appSettings.logout.description'),
      onPress: () => setLogoutModalVisible(true),
    },
    {
      icon: require('../assets/icons/delete.png'),
      title: t('appSettings.delete.title'),
      description: t('appSettings.delete.description'),
      onPress: () => setShowDeleteModal(true),
    },
  ];

  return (
    <View
      style={[
        styles.sectionContainer,
        {
          borderColor: theme.borderColor,
          backgroundColor: theme.cardBackground,
        },
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.sectionTitle}]}>
        {t('appSettings.sectionTitle')}
      </Text>

      {infoItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.7}
          onPress={item.onPress}>
          <View
            style={[
              styles.card,
              {
                marginBottom: index !== infoItems.length - 1 ? 20 : 0,
              },
            ]}>
            <View style={styles.iconContainer}>
              <Image
                source={item.icon}
                style={styles.icon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.textContent}>
              <Text style={[styles.cardTitle, {color: theme.appInfoHeading}]}>
                {item.title}
              </Text>
              <Text style={[styles.cardDesc, {color: theme.subText}]}>
                {item.description}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      {/* Modals */}
      <ThemeSelectorModal
        isVisible={isThemeModalVisible}
        onClose={() => setThemeModalVisible(false)}
      />
      <LanguageSelectorModal
        isVisible={isLanguageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
      />
      <LogoutConfirmationModal
        isVisible={isLogoutModalVisible}
        onClose={() => setLogoutModalVisible(false)}
      />
      <DeleteAccountModal
        isVisible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />
    </View>
  );
};

export default AppSettingsSection;

const styles = StyleSheet.create({
  sectionContainer: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'Poppins',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    width: 40,
    height: 40,
  },
  textContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  cardDesc: {
    fontSize: 12,
    marginTop: 2,
    fontFamily: 'Poppins',
  },
});
