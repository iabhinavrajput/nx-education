import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Text,
  Dimensions,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const {width} = Dimensions.get('window');
const CARD_MARGIN = 12;
const CARD_WIDTH = (width - CARD_MARGIN * 5) / 4;

type ForexCardProps = {
  icon: any;
  title: string;
  onPress?: () => void;
};

const ForexCard: React.FC<ForexCardProps> = ({icon, title, onPress}) => {
  const {theme} = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.forexCard,
        {width: CARD_WIDTH, marginHorizontal: CARD_MARGIN / 2},
      ]}
      onPress={onPress}>
      <View style={[styles.forexIcon, {backgroundColor: theme.cardBackground}]}>
        <Image style={styles.iconImage} source={icon} />
      </View>
      <Text style={[styles.forexTitle, {color: theme.text}]} numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ForexCard;

const styles = StyleSheet.create({
  forexCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  forexIcon: {
    width: '100%',
    aspectRatio: 1.2,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  iconImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  forexTitle: {
    textAlign: 'center',
    fontSize: wp('3%'),
    lineHeight: wp('4%'),
    fontWeight: '500',
    fontFamily: 'Poppins',
  },
});
