import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {useTheme} from '../context/ThemeContext';

interface Props {
  title: string;
  highlightText: string;
  afterText: string;
  icon: any;
}

const NotificationCard: React.FC<Props> = ({
  title,
  highlightText,
  afterText,
  icon,
}) => {
  const {theme} = useTheme();

  return (
    <View
      style={[
        styles.card,
        {backgroundColor: theme.cardBackground, shadowColor: theme.text},
      ]}>
      <View style={styles.iconContainer}>
        <Image
          source={require('../assets/icons/noti.png')} // Adjust the path if needed
          style={styles.iconImage}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={[styles.titleText, {color: theme.notificationsHeading}]}>
          {title}
          {/* <Image source={icon} style={styles.notiIconImage} /> */}
        </Text>

        <Text style={[styles.descriptionText, {color: theme.subText}]}>
          {/* Mix text with different styles */}
          <Text
            style={{
              color: theme.highlightedText,
              fontFamily: 'Poppins-SemiBold',
            }}>
            {highlightText}
          </Text>
          <Text
            style={{
              color: theme.sampleText,
              fontFamily: 'Poppins-Regular',
            }}>
            {afterText}
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  iconContainer: {
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 24,
    height: 24,
    backgroundColor: '#FFB6C1',
    borderRadius: 12,
  },
  textContainer: {
    flex: 1,
  },
  titleText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    marginBottom: 4,
  },
  descriptionText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    lineHeight: 18,
  },
  iconImage: {
    width: 40, // or 32, depending on your Figma
    height: 40,
    resizeMode: 'contain',
  },
  notiIconImage: {
    width: 12, // or 32, depending on your Figma
    height: 12,
    marginLeft: 8,
    resizeMode: 'contain',
  },
});
