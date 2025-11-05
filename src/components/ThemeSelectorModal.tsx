import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import {useTheme} from '../context/ThemeContext';
import {useTranslation} from 'react-i18next';

const {width} = Dimensions.get('window');

interface ThemeSelectorModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isVisible,
  onClose,
}) => {
  const {theme, setTheme} = useTheme();
  const currentTheme = theme.mode;
  const {t} = useTranslation();
  const handleSelect = (mode: 'light' | 'dark') => {
    setTheme(mode);
    onClose();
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

        <Text style={[styles.title, {color: theme.text}]}>
          {' '}
          {t('modals.themeModal.title')}
        </Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleSelect('light')}>
          <Image
            source={
              currentTheme === 'light'
                ? require('../assets/icons/radio_checked.png')
                : require('../assets/icons/radio_unchecked.png')
            }
            style={styles.radio}
          />
          <Text style={[styles.optionText, {color: theme.subText}]}>
            {t('modals.themeModal.light')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleSelect('dark')}>
          <Image
            source={
              currentTheme === 'dark'
                ? require('../assets/icons/radio_checked.png')
                : require('../assets/icons/radio_unchecked.png')
            }
            style={styles.radio}
          />
          <Text style={[styles.optionText, {color: theme.subText}]}>
            {t('modals.themeModal.dark')}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default ThemeSelectorModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    width: width,
    height: 189,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'Poppins', // Poppins font applied here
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
    fontFamily: 'Poppins', // Poppins font applied here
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
});
