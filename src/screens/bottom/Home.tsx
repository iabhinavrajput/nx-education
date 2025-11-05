import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Platform,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import Carousel from '../../components/Carousel';
import LinearGradient from 'react-native-linear-gradient';
import RecordingCard from '../../components/RecordingCard';
import ForexCard from '../../components/ForexCard';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';
import {GradientText} from '../../components';
import {SolarIcon} from 'react-native-solar-icons';
import {HomeActive} from '../../assets/icons/bottomTabBar/solar/HomeActive';
import {useGetProfileQuery} from '../../services/auth';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useTranslation} from 'react-i18next';
import {
  useGetUpcomingWebinarsQuery,
  useGetWebinarsQuery,
  useRegisterForWebinarMutation,
} from '../../services/webinar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import showToast from '../../utils/toastService';
const Home = () => {
  const {data, error, isLoading} = useGetProfileQuery();
  const {width: screenWidth} = Dimensions.get('window');
  const {
    data: upcomingWebinar,
    error: webinarError,
    isLoading: isWebinarLoading,
  } = useGetUpcomingWebinarsQuery();
  const [registerForWebinar, {isLoading: isRegistering}] =
    useRegisterForWebinarMutation();

  // console.log('upcomingWebinars', upcomingWebinar?.webinars[0]);
  const userName = data?.data?.username;
  const profile = data?.profile;
  const insets = useSafeAreaInsets();
  const [showAllForex, setShowAllForex] = React.useState(false);
  const [isRegistered, setIsRegistered] = React.useState(false);
  const [isRegisteringg, setIsRegisteringg] = React.useState(false);

  const navigation = useNavigation();
  const {theme} = useTheme();
  const {t} = useTranslation();

  const recordingCards = [
    {
      id: 1,
      img: require('../../assets/icons/quick-insights/upcoming-1.png'),
      text: t('recordingCard.latestRecordings'),
      navigateTo: 'webinar',
    },
    {
      id: 2,
      img: require('../../assets/icons/quick-insights/upcoming-2.png'),
      text: t('recordingCard.latestBlogs'),
      navigateTo: 'blogs',
    },
  ];

  const forexItems = [
    {
      icon: require('../../assets/forexIcons/money-exchange.png'),
      title: t('screens.home.forexTools.currencyConverter'),
      url: 'https://widgets.fxsignals.ae/currencyconverter.html',
    },
    {
      icon: require('../../assets/forexIcons/mage_chart.png'),
      title: t('screens.home.forexTools.fxCrossRates'),
      url: 'https://widgets.fxsignals.ae/fxcrossrates.html',
    },
    {
      icon: require('../../assets/forexIcons/calculator.png'),
      title: t('screens.home.forexTools.pipCalculator'),
      url: 'https://widgets.fxsignals.ae/pipcalculator.html',
    },
    {
      icon: require('../../assets/forexIcons/time.png'),
      title: t('screens.home.forexTools.forexMarketHours'),
      url: 'https://widgets.fxsignals.ae/forexmarkethours.html',
    },
    {
      icon: require('../../assets/forexIcons/money-exchange.png'),
      title: t('screens.home.forexTools.profitCalculator'),
      url: 'https://widgets.fxsignals.ae/profitcalculator.html',
    },
    {
      icon: require('../../assets/forexIcons/mage_chart.png'),
      title: t('screens.home.forexTools.marginRequirements'),
      url: 'https://widgets.fxsignals.ae/marginrequirements.html',
    },
    {
      icon: require('../../assets/forexIcons/calculator.png'),
      title: t('screens.home.forexTools.overnightSwaps'),
      url: 'https://widgets.fxsignals.ae/overnightswaps.html',
    },
    {
      icon: require('../../assets/forexIcons/time.png'),
      title: t('screens.home.forexTools.positionSizeCalculator'),
      url: 'https://widgets.fxsignals.ae/positionsizecalculator.html',
    },
  ];

  // Calculate how many items to show per row based on device width
  const itemsPerRow = 4;

  // Ensure that we show multiples of itemsPerRow
  const displayedForexItems = showAllForex
    ? forexItems
    : forexItems.slice(0, itemsPerRow); // Always show first 4 items
  React.useEffect(() => {
    const checkRegistrationStatus = async () => {
      const registrationStatus = await AsyncStorage.getItem('isRegistered');
      if (registrationStatus === 'true') {
        setIsRegistered(true);
      }
    };

    checkRegistrationStatus();
  }, []);

  const handleWebinarRegistration = async () => {
    try {
      setIsRegisteringg(true);

      const userDataString = await AsyncStorage.getItem('userData');
      if (!userDataString) throw new Error('User data not found');

      const userData = JSON.parse(userDataString);
      const {user_id, username, email, mobile} = userData;

      const payload = {
        user_id,
        webinar_id: String(upcomingWebinar?.data?.[0]?.id),
        username,
        email,
        mobile,
      };

      const res = await registerForWebinar(payload).unwrap();

      if (res?.status === true) {
        const webinarId = upcomingWebinar?.data?.[0]?.id;
        await AsyncStorage.setItem(
          `isRegistered:${user_id}:${webinarId}`,
          'true',
        );

        setIsRegistered(true);
        showToast('success', 'Registration Successful', res?.message || '');
      } else {
        throw new Error(res?.message || 'Registration failed');
      }
    } catch (error: any) {
      showToast(
        'error',
        'Registration Failed',
        error?.data?.message || error?.message || 'Something went wrong',
      );
    } finally {
      setIsRegisteringg(false);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView
        style={[styles.container, {backgroundColor: theme.background}]}
        contentContainerStyle={{paddingBottom: insets.bottom + 80}}>
        <View style={styles.userContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('myprofile')}
            style={[styles.user, {backgroundColor: '#333333'}]}>
            <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <Path
                d="M16 5C14.6739 5 13.4021 5.52678 12.4644 6.46447C11.5267 7.40215 11 8.67392 11 10C11 11.3261 11.5267 12.5979 12.4644 13.5355C13.4021 14.4732 14.6739 15 16 15C17.326 15 18.5978 14.4732 19.5355 13.5355C20.4732 12.5979 21 11.3261 21 10C21 8.67392 20.4732 7.40215 19.5355 6.46447C18.5978 5.52678 17.326 5 16 5ZM10.6666 17.6667C9.34054 17.6667 8.06877 18.1935 7.13109 19.1311C6.19341 20.0688 5.66663 21.3406 5.66663 22.6667V24.2507C5.66663 25.256 6.39463 26.112 7.38663 26.2733C13.0906 27.2053 18.9093 27.2053 24.6133 26.2733C25.0931 26.1944 25.5292 25.9478 25.8442 25.5774C26.1592 25.207 26.3325 24.7369 26.3333 24.2507V22.6667C26.3333 21.3406 25.8065 20.0688 24.8688 19.1311C23.9312 18.1935 22.6594 17.6667 21.3333 17.6667H20.88C20.6311 17.6676 20.3893 17.7058 20.1546 17.7813L19 18.1587C17.0506 18.7951 14.9493 18.7951 13 18.1587L11.8453 17.7813C11.6113 17.7063 11.3671 17.6676 11.1213 17.6667H10.6666Z"
                fill="#fff"
              />
            </Svg>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.notificationIcon}
            onPress={() => navigation.navigate('notifications')}>
            <Image
              source={require('../../assets/icons/notificationsIcon.png')} // Add the notification icon image path
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
        {/* <SolarIcon name="HandShake" size={32} color="#000" /> */}
        <Text style={[styles.title, {color: theme.text}]}>
          Welcome back, <Text style={styles.textPrimary}>{userName}</Text>
        </Text>
        <Text style={[styles.subTitle, {color: theme.sectionSubText}]}>
          {t('screens.home.learningContinue')}
        </Text>
        <View style={styles.carouselWrapper}>
          <Carousel />
        </View>

        {upcomingWebinar?.webinars?.length > 0 && (
          <>
            <GradientText
              text={t('gradientText.upcomingWebinars')}
              style={styles.heading}
            />
            <View
              style={[
                styles.registerWrapper,
                {borderColor: theme.borderColor},
              ]}>
              <View style={styles.colSix}>
                <Text style={[styles.registerDate, {color: theme.dateNTime}]}>
                  {upcomingWebinar?.webinars[0]?.webinar_date}
                </Text>
                <Text style={[styles.registerHead, {color: theme.upcoming}]}>
                  {upcomingWebinar?.webinars[0]?.webinar_topic}
                </Text>
              </View>
              <View style={styles.colFour}>
                {isRegistered ? (
                  <Text style={styles.registeredText}>✅ Registered</Text>
                ) : (
                  <TouchableOpacity
                    onPress={handleWebinarRegistration}
                    disabled={isRegistering}>
                    <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      colors={['#F0597A', '#982F53']}
                      style={styles.button}>
                      {isRegistering ? (
                        <ActivityIndicator color="#fff" />
                      ) : (
                        <Text style={styles.buttonText}>Register Now</Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </>
        )}

        <Text
          style={[styles.heading, styles.upcoming, {color: theme.upcoming}]}>
          {t('screens.home.quickInsights')}
        </Text>
        <Text style={[styles.subTitle, {color: theme.sectionSubText}]}>
          {t('screens.home.readBlogWatchRecording')}
        </Text>
        <View style={styles.recordingRow}>
          {recordingCards.map(card => (
            <RecordingCard
              key={card.id}
              img={card.img}
              text={card.text}
              onIconPress={() => navigation.navigate(card.navigateTo)}
            />
          ))}
        </View>
        <View
          style={[
            styles.cardWrapper,
            styles.forexWrapper,
            styles.forexHeaderRow,
          ]}>
          <Text style={[styles.heading, styles.upcoming, {color: theme.text}]}>
            {t('screens.home.forexToolAccess')}
          </Text>
          <TouchableOpacity onPress={() => setShowAllForex(!showAllForex)}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              colors={['#F0597A', '#982F53']}
              style={styles.buttonSmall}>
              <Text style={[styles.buttonText, {paddingHorizontal: 8}]}>
                {showAllForex
                  ? t('screens.home.viewLess')
                  : t('screens.home.viewMore')}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        <Text
          style={[
            styles.subTitle,
            {color: theme.sectionSubText, marginBottom: 12},
          ]}>
          {t('screens.home.forexSectionSubtitle')}
        </Text>
        <View style={styles.forexCardRow}>
          {displayedForexItems.map((item, index) => (
            <View key={index} style={styles.forexCardContainer}>
              <ForexCard
                icon={item.icon}
                title={item.title}
                onPress={() => {
                  navigation.navigate('forexwebviewscreen', {
                    url: item.url,
                    title: item.title,
                  });
                }}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('4%'),
  },
  userContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  user: {
    borderRadius: wp('15%'),
    width: wp('15%'),
    height: wp('15%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    width: wp('15%'),
    height: wp('15%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  textPrimary: {
    color: '#982F53',
    fontFamily: 'Poppins-SemiBold',
  },
  title: {
    fontSize: wp('6.2%'),
    lineHeight: wp('8.5%'),
    fontWeight: '600',
    marginBottom: hp('0.5%'),
    fontFamily: 'Poppins-SemiBold',
  },
  subTitle: {
    fontSize: wp('3.8%'),
    fontWeight: '400',
    marginBottom: hp('2%'),
    fontFamily: 'Poppins-Regular',
  },
  carouselWrapper: {
    width: '100%',
    marginBottom: hp('4%'),
  },
  heading: {
    fontSize: wp('4.8%'),
    fontWeight: '600',
    color: '#982F53',
    marginBottom: hp('1.5%'),
    fontFamily: 'Poppins-SemiBold',
  },
  registerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('3.5%'),
    borderWidth: 0.5,
    borderRadius: wp('3%'),
    marginBottom: hp('3%'),
  },
  colSix: {
    width: '59%',
  },
  registerDate: {
    marginBottom: hp('1%'),
    fontSize: wp('3.2%'),
    lineHeight: wp('4.5%'),
    fontFamily: 'Poppins-Regular',
  },
  forexHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  buttonSmall: {
    paddingVertical: Platform.OS == 'ios' ? 0 : 6,
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 12,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerHead: {
    fontSize: wp('3.7%'),
    lineHeight: wp('5%'),
    fontWeight: '500',
    fontFamily: 'Poppins-SemiBold',
  },
  colFour: {
    width: '39%',
  },
  button: {
    marginTop: 16,
    marginBottom: 12,
    paddingVertical: Platform.OS == 'ios' ? 0 : 10,
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 10,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSmall: {
    paddingVertical: hp('0.9%'),
    paddingHorizontal: wp('3%'),
    borderRadius: wp('2%'),
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
  },
  upcoming: {
    marginBottom: hp('0.7%'),
  },
  recordingRow: {
    marginBottom: hp('4%'),
    flexDirection: 'row',
    gap: wp('4%'),
  },
  forexWrapper: {
    marginTop: hp('4%'),
    marginBottom: hp('4%'),
  },
  forexHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('0.5%'),
  },
  forexCardRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 100,
  },
  forexCardContainer: {
    width: '23.5%', // Slightly less than 25% to account for spacing
    marginBottom: 12,
  },
  registeredWrapper: {
    backgroundColor: '#E6F4EA',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  registeredText: {
    color: '#2E7D32', // Green color
    fontSize: wp('3.5%'),
    fontFamily: 'Poppins-SemiBold',
  },
});
