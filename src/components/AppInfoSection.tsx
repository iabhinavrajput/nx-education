import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const AppInfoSection = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const {t} = useTranslation();
  const infoItems = [
    {
      icon: require('../assets/icons/aboutUsIcon.png'),
      title: t('appInfo.aboutUs.title'),
      description: t('appInfo.aboutUs.description'),
      screen: 'aboutusscreen',
    },
    {
      icon: require('../assets/icons/terms.png'),
      title: t('appInfo.terms.title'),
      description: t('appInfo.terms.description'),
      screen: 'tncscreen',
    },
    {
      icon: require('../assets/icons/privacy.png'),
      title: t('appInfo.privacy.title'),
      description: t('appInfo.privacy.description'),
      screen: 'privacyscreen',
    },
    {
      icon: require('../assets/icons/disclaimer.png'),
      title: t('appInfo.disclaimer.title'),
      description: t('appInfo.disclaimer.description'),
      screen: 'disclaimerscreen',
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
        {t('appInfo.sectionTitle')}
      </Text>

      {infoItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(item.screen)}>
          <View
            style={[
              styles.card,
              {
                marginBottom: index !== infoItems.length - 1 ? 20 : 0,
              },
            ]}>
            <View
              style={[
                styles.iconContainer,
                {backgroundColor: theme.infoCardIconBg},
              ]}>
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
    </View>
  );
};

export default AppInfoSection;

const styles = StyleSheet.create({
  sectionContainer: {
    width: '100%',
    paddingTop: 16,
    paddingRight: 15,
    paddingBottom: 16,
    paddingLeft: 15,
    borderRadius: 12,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'Poppins', // Poppins font applied here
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
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: '#F0597A',
  },
  icon: {
    width: 20,
    height: 20,
  },
  textContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins', // Poppins font applied here
  },
  cardDesc: {
    fontSize: 12,
    marginTop: 2,
    fontFamily: 'Poppins', // Poppins font applied here
  },
});
