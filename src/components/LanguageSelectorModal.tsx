import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  I18nManager,
  ActivityIndicator,
} from 'react-native';
import Modal from 'react-native-modal';
import {useTheme} from '../context/ThemeContext';
import {useTranslation} from 'react-i18next';
import i18n from '../localizations/i18n';
import RNRestart from 'react-native-restart';
const {width} = Dimensions.get('window');

interface LanguageSelectorModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  isVisible,
  onClose,
}) => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const currentTheme = theme.mode;

  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi' | 'ar'>(
    'en',
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const currentLang = i18n.language;
      if (['hi', 'ar'].includes(currentLang)) {
        setSelectedLanguage(currentLang as 'hi' | 'ar');
      } else {
        setSelectedLanguage('en');
      }
    }
  }, [isVisible]);

  const handleLanguageChange = async (lang: 'en' | 'hi' | 'ar') => {
    if (lang !== i18n.language) {
      const isRTL = lang === 'ar';
      const currentRTL = I18nManager.isRTL;

      setIsLoading(true);

      try {
        await i18n.changeLanguage(lang);

        if (isRTL !== currentRTL) {
          I18nManager.allowRTL(isRTL);
          I18nManager.forceRTL(isRTL);
        }

        // Delay to allow loader to show before restart
        setTimeout(() => {
          RNRestart.Restart();
        }, 500);
      } catch (error) {
        console.error('Language change failed:', error);
        setIsLoading(false);
        onClose();
      }
    } else {
      onClose();
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropTransitionOutTiming={0}>
      <View style={[styles.container, {backgroundColor: theme.cardBackground}]}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Image
            source={
              currentTheme === 'light'
                ? require('../assets/icons/lightCross.png')
                : require('../assets/icons/darkCross.png')
            }
            style={styles.closeIcon}
          />
        </TouchableOpacity>

        {isLoading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
            <Text style={[styles.loaderText, {color: theme.text}]}>
              {t('languageModal.switchingLanguage')}
            </Text>
          </View>
        ) : (
          <>
            <Text style={[styles.title, {color: theme.text}]}>
              {t('languageModal.title')}
            </Text>
            <TouchableOpacity
              style={styles.option}
              onPress={() => handleLanguageChange('en')}>
              <Image
                source={require('../assets/languages/english.png')}
                style={styles.flag}
              />
              <Text style={[styles.optionText, {color: theme.subText}]}>
                {t('languageModal.english')}
              </Text>
              <View style={styles.radioWrapper}>
                <Image
                  source={
                    selectedLanguage === 'en'
                      ? require('../assets/icons/radio_checked.png')
                      : require('../assets/icons/radio_unchecked.png')
                  }
                  style={styles.radio}
                />
              </View>
            </TouchableOpacity>
            // Hindi
            <TouchableOpacity
              style={styles.option}
              onPress={() => handleLanguageChange('hi')}>
              <Image
                source={require('../assets/languages/hindi.png')}
                style={styles.flag}
              />
              <Text style={[styles.optionText, {color: theme.subText}]}>
                {t('languageModal.hindi')}
              </Text>
              <View style={styles.radioWrapper}>
                <Image
                  source={
                    selectedLanguage === 'hi'
                      ? require('../assets/icons/radio_checked.png')
                      : require('../assets/icons/radio_unchecked.png')
                  }
                  style={styles.radio}
                />
              </View>
            </TouchableOpacity>
            // Arabic
            <TouchableOpacity
              style={styles.option}
              onPress={() => handleLanguageChange('ar')}>
              <Image
                source={require('../assets/languages/arabic.png')}
                style={styles.flag}
              />
              <Text style={[styles.optionText, {color: theme.subText}]}>
                {t('languageModal.arabic')}
              </Text>
              <View style={styles.radioWrapper}>
                <Image
                  source={
                    selectedLanguage === 'ar'
                      ? require('../assets/icons/radio_checked.png')
                      : require('../assets/icons/radio_unchecked.png')
                  }
                  style={styles.radio}
                />
              </View>
            </TouchableOpacity>
          </>
        )}
      </View>
    </Modal>
  );
};

export default LanguageSelectorModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    width: width,
    height: 245,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'Poppins',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radio: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  optionText: {
    fontSize: 14,
    fontFamily: 'Poppins',
  },
  closeButton: {
    position: 'absolute',
    top: 18,
    right: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeIcon: {
    width: 15,
    height: 15,
  },
  loaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 140,
  },
  loaderText: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: 'Poppins',
  },
  flag: {
    width: 24,
    height: 24,
    marginRight: 12,
    borderRadius: 12,
  },
  radioWrapper: {
    marginLeft: 'auto',
  },
});
