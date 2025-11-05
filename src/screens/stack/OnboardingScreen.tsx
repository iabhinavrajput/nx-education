import {useNavigation} from '@react-navigation/native';
import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  PixelRatio,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-swiper';
import {useTheme} from '../../context/ThemeContext';
import {GradientText} from '../../components';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import {fetchUserData} from '../../utils/authUtils';

const {width} = Dimensions.get('window');
const scale = width / 375;

const normalize = size => {
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

const GradientDot = ({active}) => {
  return active ? (
    <LinearGradient
      colors={['#F0597A', '#982F53']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={styles.activeGradientDot}
    />
  ) : (
    <View style={styles.dot} />
  );
};

const OnBoardingScreen = () => {
  const navigation = useNavigation();
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();
  const {t} = useTranslation();

  const slides = [
    {
      id: 1,
      image: require('../../assets/onboarding/onboardingslider1.png'),
    },
    {
      id: 2,
      image: require('../../assets/onboarding/onboardingslider2.png'),
    },
    {
      id: 3,
      image: require('../../assets/onboarding/onboardingslider3.png'),
    },
  ];

  useEffect(() => {
    const checkLoginStatus = async () => {
      const userData = await fetchUserData(); // Use your utility function here
      if (userData) {
        // If user is logged in, navigate to home or main screen
        navigation.replace('parent'); // Change 'home' to your actual main screen name
      }
    };

    checkLoginStatus();
  }, [navigation]);
  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={styles.sliderWrapper}>
        <Swiper
          autoplay
          loop
          showsPagination
          dot={<GradientDot active={false} />}
          activeDot={<GradientDot active={true} />}
          paginationStyle={styles.pagination}>
          {slides.map(slide => (
            <View style={styles.slide} key={slide.id}>
              <Image source={slide.image} style={styles.image} />
            </View>
          ))}
        </Swiper>
      </View>

      <View
        style={[
          styles.content,
          {paddingBottom: insets.bottom + normalize(16)},
        ]}>
        <GradientText
          text={t('screens.onboarding.heading')}
          style={styles.heading}
        />{' '}
        <Text style={[styles.description, {color: theme.subText}]}>
          {t('screens.onboarding.description')} {/* Translated description */}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('login')}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            colors={['#F0597A', '#982F53']}
            style={styles.button}>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>
                {t('screens.onboarding.getStarted')}{' '}
                {/* Translated button text */}
              </Text>
              <View style={styles.arrowContainer}>
                <Image
                  source={require('../../assets/icons/forward_arrow.png')}
                  style={styles.arrowImage}
                />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sliderWrapper: {
    marginTop: normalize(164),
    height: normalize(280),
    justifyContent: 'center',
    alignItems: 'center',
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: normalize(240),
    height: normalize(240),
    resizeMode: 'contain',
  },
  pagination: {
    bottom: -normalize(1),
  },
  dot: {
    width: normalize(10),
    height: normalize(6),
    borderRadius: normalize(3),
    marginHorizontal: normalize(4),
    backgroundColor: '#CCCCCC',
  },
  activeGradientDot: {
    width: normalize(28),
    height: normalize(6),
    borderRadius: normalize(3),
    marginHorizontal: normalize(4),
  },
  content: {
    paddingHorizontal: normalize(24),
    alignItems: 'center',
    marginTop: normalize(32),
    paddingBottom: Platform.OS === 'ios' ? normalize(32) : 0,
  },
  heading: {
    fontSize: normalize(24),
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  description: {
    fontSize: normalize(16),
    textAlign: 'center',
    marginTop: normalize(10),
    paddingHorizontal: normalize(20),
    fontFamily: 'Poppins-Regular',
  },
  button: {
    marginTop: normalize(40),
    height: normalize(60),
    width: normalize(287),
    borderRadius: normalize(8),
    paddingHorizontal: Platform.OS == 'ios' ? 0 : normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: normalize(17),
    fontWeight: '500',
    textAlignVertical: 'center',
    fontFamily: 'Poppins-SemiBold',
    lineHeight: normalize(24),
  },
  arrowContainer: {
    width: normalize(24),
    height: normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: normalize(12),
    marginTop: normalize(1),
  },
  arrowImage: {
    width: normalize(16),
    height: normalize(16),
    resizeMode: 'contain',
  },
});
