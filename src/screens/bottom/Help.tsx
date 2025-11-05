import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {GradientHeader, SupportCard} from '../../components';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next'; // Import i18next

const Help = () => {
  const {theme} = useTheme();
  const {t} = useTranslation(); // Initialize translation
  const navigation = useNavigation();

  const contacts = [
    {
      id: 1,
      title: t('screens.help.contactSupport.title'),
      para: t('screens.help.contactSupport.description'),
      screen: 'contactsupport',
      icon: require('../../assets/icons/emailIcon.png'),
    },
    {
      id: 2,
      title: t('screens.help.chatWithMentor.title'),
      para: t('screens.help.chatWithMentor.description'),
      screen: 'chatwithmentorscreen',
      icon: require('../../assets/icons/chatWIthMentor.png'),
    },
  ];

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('screens.help.title')} />{' '}
      <ScrollView style={styles.content}>
        <View style={styles.box}>
          <Text style={[styles.title, {color: theme.text}]}>
            {t('screens.help.supportTitle')}
          </Text>
          <View style={{gap: 20}}>
            {contacts.map(contact => (
              <TouchableOpacity
                key={contact.id}
                activeOpacity={0.7}
                onPress={() => navigation.navigate(contact.screen)}>
                <SupportCard
                  title={contact.title}
                  para={contact.para}
                  icon={contact.icon}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Help;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  box: {
    padding: 16,
    borderRadius: 6,
    borderWidth: 0.5,
    borderStyle: 'solid',
    borderColor: '#C6BCC0',
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    marginBottom: 20,
  },
});
