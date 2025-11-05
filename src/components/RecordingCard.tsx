import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
  ImageSourcePropType,
  Dimensions,
} from 'react-native';
import Svg, {Path} from 'react-native-svg';

const {width: screenWidth} = Dimensions.get('window');

type RecordingCardProps = {
  img: ImageSourcePropType;
  text: string;
  onIconPress: () => void;
  onCardPress?: () => void;
  backgroundImage?: ImageSourcePropType;
};

const RecordingCard: React.FC<RecordingCardProps> = ({
  img,
  text,
  onIconPress,
  onCardPress,
  backgroundImage = require('../assets/icons/quick-insights/quickInsightsbg.png'),
}) => {
  const cardWidth = screenWidth * 0.42;

  return (
    <TouchableOpacity
      onPress={onCardPress || onIconPress}
      style={[styles.touchArea, {width: cardWidth}]}
      accessibilityRole="button"
      accessibilityLabel={`Recording card with title ${text}`}>
      <ImageBackground
        source={backgroundImage}
        resizeMode="cover"
        imageStyle={styles.bgImage}
        style={styles.card}>
        <TouchableOpacity
          onPress={onIconPress}
          style={styles.topRightIcon}
          accessibilityRole="button"
          accessibilityLabel="Edit icon">
          <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <Path
              d="M13.75 1.875H18.125V6.25M17.1875 2.8125L12.5 7.5M10.625 3.125H5C4.50272 3.125 4.02581 3.32254 3.67417 3.67417C3.32254 4.02581 3.125 4.50272 3.125 5V15C3.125 15.4973 3.32254 15.9742 3.67417 16.3258C4.02581 16.6775 4.50272 16.875 5 16.875H15C15.4973 16.875 15.9742 16.6775 16.3258 16.3258C16.6775 15.9742 16.875 15.4973 16.875 15V9.375"
              stroke="#F0597A"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>

        <View style={styles.content}>
          <Image style={styles.cardImg} source={img} />
          <Text style={styles.text}>{text}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default RecordingCard;

const styles = StyleSheet.create({
  touchArea: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  card: {
    paddingVertical: 20,
    paddingHorizontal: 14,
    height: 140,
    justifyContent: 'space-between',
  },
  bgImage: {
    borderRadius: 12,
  },
  topRightIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
    padding: 4,
  },
  cardImg: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  content: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    flex: 1,
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    fontFamily: 'Poppins-SemiBold',
  },
});
