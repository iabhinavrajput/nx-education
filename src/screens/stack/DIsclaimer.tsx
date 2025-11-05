import React from 'react';
import {View, StyleSheet, ScrollView, Text} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader} from '../../components';
import {useTranslation} from 'react-i18next';

const DisclaimerScreen: React.FC = () => {
  const {theme, isDarkMode} = useTheme();
  const {t} = useTranslation();

  const terms = [
    t('screens.disclaimer.points.0'),
    t('screens.disclaimer.points.1'),
    t('screens.disclaimer.points.2'),
    t('screens.disclaimer.points.3'),
    t('screens.disclaimer.points.4'),
  ];
  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.disclaimer')} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.introText, {color: theme.subText}]}>
          {t('screens.disclaimer.intro')}
        </Text>

        {terms.map((item, index) => (
          <View key={index} style={styles.bulletContainer}>
            <View
              style={[
                styles.bullet,
                {backgroundColor: isDarkMode ? '#fff' : '#000'},
              ]}
            />
            <Text style={[styles.bulletText, {color: theme.text}]}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default DisclaimerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  introText: {
    fontSize: 14,
    lineHeight: 22,
    padding: 10,
    fontFamily: 'Poppins',
    marginTop: 12,
  },
  bulletContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'Poppins',
  },
});
