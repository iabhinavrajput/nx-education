import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {useTheme} from '../context/ThemeContext';

const TradeNowCard = ({icon, title, description, buttonText, onPress}) => {
  const {theme} = useTheme();

  return (
    <View style={[styles.card, {backgroundColor: theme.cardBackground}]}>
      <View style={styles.leftSection}>
        <View style={[styles.iconWrapper]}>
          <Image source={icon} style={styles.icon} />
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={[styles.title, {color: theme.sectionTitle}]}>{title}</Text>
        <Text style={[styles.subtitle, {color: theme.sectionSubText}]}>
          {description}
        </Text>
        <TouchableOpacity
          onPress={onPress}
          style={[styles.button, {backgroundColor: '#F0597A33'}]}>
          <Text style={[styles.buttonText]}>{buttonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  leftSection: {
    marginRight: 16,
  },
  iconWrapper: {
    borderRadius: 30,
    padding: 12,
  },
  icon: {
    width: 48,
    height: 48,
  },
  rightSection: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'Poppins',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 12,
    fontFamily: 'Poppins',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontSize: 14,
    color: '#F0597A',
    fontFamily: 'Poppins',
  },
});

export default TradeNowCard;
