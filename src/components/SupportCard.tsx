import React from 'react';
import {StyleSheet, View, Text, Image} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import GradientText from './GradientText';

type SupportCardProps = {
  title: string;
  para: string;
  icon: any; // Accepts require() PNG image
};

const SupportCard: React.FC<SupportCardProps> = ({title, para, icon}) => {
  const {theme} = useTheme();
  return (
    <View style={styles.supportCard}>
      <View style={styles.suppIcon}>
        <Image source={icon} style={styles.iconImage} />
      </View>
      <View>
        <GradientText
          text={title}
          style={[styles.suppTitle, {color: theme.subText}]}
        />
        <Text style={[styles.suppContent, {color: theme.subText}]}>{para}</Text>
      </View>
    </View>
  );
};

export default SupportCard;

const styles = StyleSheet.create({
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  suppIcon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 4,
  },
  iconImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
    tintColor: '#F0597A', // Remove this if the icon has original colors
  },
  suppTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    marginBottom: 4,
  },
  suppContent: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: '#666666',
  },
});
