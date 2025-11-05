import React, {useTransition} from 'react';
import {View, StyleSheet, ScrollView, Text} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader} from '../../components';
import {useTranslation} from 'react-i18next';

const PrivacyPolicyScreen: React.FC = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.privacy')} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.policyText, {color: theme.subText}]}>
          {t('screens.privacyPolicy.content')}
        </Text>
      </ScrollView>
    </View>
  );
};

export default PrivacyPolicyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  policyText: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'Poppins',
    fontWeight: 400,
  },
});
