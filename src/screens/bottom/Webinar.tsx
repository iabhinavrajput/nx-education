import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {
  AccountSettingsSection,
  AppInfoSection,
  CustomInput,
  GradientHeader,
  GradientText,
  LiveWebinarCard,
  RecordedWebinar,
  UpcomingWebinarCard,
} from '../../components';
import ProfileCard from '../../components/ProfileCard';
import {useTheme} from '../../context/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BlogFilterModal from '../../components/BlogFIlterModal';
import {useGetWebinarsQuery} from '../../services/webinar';
import NoDataFound from '../../components/NoDataFound';
import {useTranslation} from 'react-i18next';

const Webinar: React.FC = () => {
  const {t} = useTranslation();
  const FILTERS = ['Live Now', 'Upcoming', 'Recorded'];
  const {theme, isDarkMode} = useTheme();
  const [activeFilter, setActiveFilter] = useState('Live Now');
  const [isFilterModalVisible, setFilterModalVisible] =
    useState<boolean>(false);
  const {data, error, isLoading} = useGetWebinarsQuery({
    webinarFilter:
      activeFilter === 'Live Now'
        ? 'active'
        : activeFilter === 'Recorded'
        ? 'expired'
        : 'upcoming',
  });

  const handleJoinNow = () => {
    // handle navigation or action
  };

  console.log('activeFIlter', activeFilter);
  console.log('recorded', data);

  if (isLoading) {
    return (
      <View style={[styles.centered, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color="#d6336c" />
      </View>
    );
  }
  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.webinars')} />

      <View style={styles.filterRow}>
        {FILTERS.map(filter => {
          const isActive = activeFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterBtn,
                {
                  backgroundColor: isActive
                    ? '#FDE4EA52'
                    : isDarkMode
                    ? '#1E1E1E'
                    : '#F2F2F2',
                  borderColor: isActive ? '#FDE4EA52' : 'transparent',
                },
              ]}>
              <View style={styles.filterBtnInner}>
                {filter === 'Live Now' && isActive && (
                  <View style={styles.greenDot} />
                )}
                <Text
                  style={[
                    styles.filterText,
                    {
                      color: isActive
                        ? '#F0597A'
                        : isDarkMode
                        ? '#FFFFFF'
                        : '#666666',
                    },
                  ]}>
                  {filter}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeFilter === 'Live Now' &&
        (isLoading ? (
          <NoDataFound />
        ) : data?.data && data.data.length > 0 ? (
          <FlatList
            data={data.data}
            keyExtractor={item => item.id}
            renderItem={({item}) => <RecordedWebinar item={item} />}
          />
        ) : (
          <NoDataFound />
        ))}

      {activeFilter === 'Upcoming' &&
        (isLoading ? (
          <NoDataFound />
        ) : data?.data && data.data.length > 0 ? (
          <FlatList
            data={data.data}
            keyExtractor={item => item.id}
            renderItem={({item}) => <RecordedWebinar item={item} />}
          />
        ) : (
          <NoDataFound />
        ))}

      {activeFilter === 'Recorded' &&
        (isLoading ? (
          <NoDataFound />
        ) : data?.data && data.data.length > 0 ? (
          <FlatList
            data={data.data}
            keyExtractor={item => item.id}
            renderItem={({item}) => <RecordedWebinar item={item} />}
          />
        ) : (
          <NoDataFound />
        ))}

      {error && !data?.data?.length && <NoDataFound />}

      <Text style={[styles.versionText, {color: theme.sectionSubText}]}>
        Version 1.0
      </Text>
    </View>
  );
};

export default Webinar;

const styles = StyleSheet.create({
  container: {flex: 1},
  scroll: {flex: 1},
  content: {padding: 16, paddingBottom: 32},
  versionText: {
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  filterBtn: {
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
  },
  filterBtnInner: {flexDirection: 'row', alignItems: 'center', gap: 6},

  greenDot: {width: 6, height: 6, borderRadius: 3, backgroundColor: 'green'},
  liveCard: {
    width: 344,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 8,
    marginTop: 12,
  },
  cardImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 12,
  },
  overlayContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {fontSize: 14, fontWeight: '600', flexShrink: 1, marginRight: 12},
  joinButton: {
    height: 40,
    width: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  joinButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  joinButtonText: {color: '#fff', fontWeight: '600', fontSize: 14},
  videoIcon: {
    marginRight: 4,
  },
  playBtn: {
    width: 24,
    height: 24,
    backgroundColor: '#F0597A',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
  },
  timeInfo: {
    width: 344,
    fontSize: 12,
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 4,
    textAlign: 'left',
    fontFamily: 'Poppins',
    fontWeight: 500,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 4,
    width: 344,
    fontWeight: 500,
  },

  timeIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
    // Optional: tint the icon to match the text color
  },
  recordedCard: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    alignItems: 'center',
  },

  recordedImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 12, // This ensures there's space between the image and text
  },

  recordedInfo: {
    flex: 1,
    justifyContent: 'center',
    fontWeight: 500,
    fontSize: 12,
    fontFamily: 'Poppins',
  },

  recordedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'Poppins-Bold',
  },

  recordedTime: {
    fontSize: 12,
    marginBottom: 8,
    fontFamily: 'Poppins',
    fontWeight: 500,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#982F53',
    marginBottom: 12,
    fontFamily: 'Poppins-SemiBold',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    paddingHorizontal: 16, // ✅ add this
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0597A',
    borderRadius: 18,
    height: 32,
    paddingHorizontal: 14,
    paddingVertical: 4,
    justifyContent: 'center',
  },
  filterText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 6,
    fontFamily: 'Poppins-Medium',
  },
  searchInput: {
    flex: 1,
  },
  hostInfo: {
    width: 344,
    fontSize: 12,
    alignSelf: 'center',
    textAlign: 'left',
    marginBottom: 12,
    fontFamily: 'Poppins',
    fontWeight: 500,
  },
  carouselTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  carouselList: {paddingLeft: 16},
  carouselCard: {
    width: 221,
    marginRight: 16,
    borderRadius: 8,
    backgroundColor: 'transparent',
    fontFamily: 'Poppins',
  },
  carouselImage: {
    width: 221,
    height: 88,
    borderRadius: 8,
    resizeMode: 'cover',
    marginBottom: 8,
  },
  carouselHeading: {
    fontSize: 14,
    fontWeight: '500',
    width: 169,
    marginBottom: 4,
    fontFamily: 'Poppins-SemiBold',
  },
  carouselSubText: {
    fontSize: 12,
    marginBottom: 8,
    fontFamily: 'Poppins',
    fontWeight: 500,
  },
  watchButton: {borderRadius: 8, overflow: 'hidden'},

  watchButtonInner: {
    backgroundColor: '#F0597A33',
    borderRadius: 6,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6, // Reduced vertical padding
    paddingHorizontal: 12, // Reduced horizontal padding
    justifyContent: 'center',
    gap: 8,
  },

  watchButtonText: {
    color: '#F0597A',
    fontWeight: '600',
    fontSize: 12, // Reduced font size
  },
  upcomingCard: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  upcomingImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginLeft: 12, // Now becomes marginLeft instead of marginRight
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
  upcomingTime: {fontSize: 12, marginBottom: 4},
  upcomingTitle: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Poppins-SemiBold',
  },
});
