// components/UpcomingWebinarCard.tsx

import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {useTheme} from '../../context/ThemeContext';

interface UpcomingWebinarCardProps {
  title: string;
  date: string;
  time: string;
  image: any;
}

const UpcomingWebinarCard: React.FC<UpcomingWebinarCardProps> = ({
  title,
  date,
  time,
  image,
}) => {
  const {theme} = useTheme();

  return (
    <View style={[styles.upcomingCard, {borderColor: theme.cardBorder}]}>
      <Image source={image} style={styles.upcomingImage} />
      <View style={styles.upcomingInfo}>
        <Text style={[styles.upcomingDate, {color: theme.subText}]}>
          {date} | {time}
        </Text>
        <Text style={[styles.upcomingTitle, {color: theme.text}]}>{title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  upcomingCard: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: 12,
  },
  upcomingImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginLeft: 12,
    resizeMode: 'cover',
  },
  upcomingInfo: {
    flex: 1,
    paddingRight: 12,
    fontWeight: 400,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
  upcomingDate: {fontSize: 12, marginBottom: 2},
  upcomingTitle: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default UpcomingWebinarCard;
