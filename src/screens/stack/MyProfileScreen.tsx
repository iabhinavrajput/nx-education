import React from 'react';
import {View, StyleSheet, ScrollView, Text} from 'react-native';
import {
  AccountSettingsSection,
  AppInfoSection,
  GradientHeader,
} from '../../components';
import ProfileCard from '../../components/ProfileCard';
import {useTheme} from '../../context/ThemeContext';
import {useTranslation} from 'react-i18next';

const MyProfileScreen: React.FC = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.myProfile')} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ProfileCard />
        <AppInfoSection />
        <AccountSettingsSection />
      </ScrollView>

      <Text style={[styles.versionText, {color: theme.sectionSubText}]}>
        Version 1.0
      </Text>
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
  versionText: {
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
});
