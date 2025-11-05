import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

const {width: screenWidth} = Dimensions.get('window');

type GradientHeaderProps = {
  title: string;
  onBack?: () => void;
};

const GradientHeader: React.FC<GradientHeaderProps> = ({title, onBack}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <LinearGradient colors={['#F0597A', '#982F53']} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <View style={styles.backIconCircle}>
              <Image
                source={require('../assets/icons/backArrow.png')} // Replace path as needed
                style={styles.backImage}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
          <Text style={styles.title}>{title}</Text>
        </View>
      </LinearGradient>
    </>
  );
};

export default GradientHeader;

const styles = StyleSheet.create({
  header: {
    width: screenWidth,
    height: 120,
    justifyContent: 'flex-end',
  },
  headerContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 8,
  },
  backIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,

    justifyContent: 'center',
    alignItems: 'center',
  },
  backImage: {
    width: 25,
    height: 25,
    tintColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
    color: '#fff',
  },
});
