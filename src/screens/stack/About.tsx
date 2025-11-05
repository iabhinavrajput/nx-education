import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader} from '../../components';
import {COLORS} from '../../theme/theme';
import {useTranslation} from 'react-i18next';

const About: React.FC = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.about')} />
      <Text style={[styles.paragraph, {color: theme.subText}]}>
        <Text style={{color: COLORS.PRIMARY, fontWeight: 'bold'}}>
          {t('screens.about.welcome')}
        </Text>
        {', '}
        {t('screens.about.description.part1')}
        {'\n\n'}
        {t('screens.about.description.part2')}
      </Text>
    </View>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 400,
    padding: 10,
    fontFamily: 'Poppins',
    marginTop: 12,
  },
});
