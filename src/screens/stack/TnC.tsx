import React, {useTransition} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Pressable,
  Linking,
} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader} from '../../components';
import GradientText from '../../components/GradientText';
import {useTranslation} from 'react-i18next';

const Tnc: React.FC = () => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const handleLinkPress = () => {
    Linking.openURL('https://www.nxgmarkets.com');
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.terms')} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.text, {color: theme.subText}]}>
          {t('screens.tnc.content.intro')}
          <Text style={{...styles.text, lineHeight: 22}}>
            <Pressable onPress={handleLinkPress}>
              <GradientText
                text={t('screens.tnc.content.website')}
                style={[styles.linkText, {lineHeight: 22, top: 1}]}
              />
            </Pressable>
          </Text>
          {'\n\n'}
          {t('screens.tnc.content.termsAgree')}
          {'\n\n'}
          {t('screens.tnc.content.eligibility')} {'\n'}
          {t('screens.tnc.content.eligibilityContent')}
          {'\n\n'}
          {t('screens.tnc.content.accountRegistration')} {'\n'}
          {t('screens.tnc.content.accountContent')}
          {'\n\n'}
          {t('screens.tnc.content.tradingServices')} {'\n'}
          {t('screens.tnc.content.tradingContent')}
          {'\n\n'}
          {t('screens.tnc.content.feesAndCharges')} {'\n'}
          {t('screens.tnc.content.feesContent')}
          {'\n\n'}
          {t('screens.tnc.content.privacyPolicy')} {'\n'}
          {t('screens.tnc.content.privacyContent')}
          {'\n\n'}
          {t('screens.tnc.content.contactUs')} {'\n'}
          {t('screens.tnc.content.contactContent')}
        </Text>
      </ScrollView>
    </View>
  );
};

export default Tnc;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  text: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 400,
    fontFamily: 'Poppins',
  },
  linkText: {
    fontSize: 14,
    fontFamily: 'Poppins',
    textDecorationLine: 'underline',
    top: 1, // fix alignment
  },
});
