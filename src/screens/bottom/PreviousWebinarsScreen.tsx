import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useGetPreviousWebinarsQuery} from '../../services/webinar';
import {useTheme} from '../../context/ThemeContext';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

import VideoPlayerModal from '../../components/VideoPlayerModal';
import PdfViewerModal from '../../components/PdfViwerModal';
import {COLORS} from '../../theme/theme';

const PreviousWebinarsScreen = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const {data, error, isLoading, isFetching} = useGetPreviousWebinarsQuery(
    undefined,
    {
      skip: isLoggedIn === false, // Skip the query if user is not logged in
    },
  );

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');

        console.log('userdatafromAsync', userData);
        setIsLoggedIn(!!userData);
      } catch (err) {
        setIsLoggedIn(false);
      }
    };
    checkLoginStatus();
  }, []);

  if (isLoggedIn === null) {
    // Still checking login state
    return (
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={{color: theme.text, marginTop: 10}}>
          Checking login status...
        </Text>
      </View>
    );
  }
  if (!isLoggedIn) {
    return (
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <View
          style={[
            styles.loginCard,
            {
              backgroundColor: theme.inputBackground,
              shadowColor: theme.text,
            },
          ]}>
          <MaterialIcons
            name="lock-outline"
            size={48}
            color={COLORS.PRIMARY}
            style={styles.lockIcon}
          />
          <Text style={[styles.loginTitle, {color: theme.text}]}>
            Members Only
          </Text>
          <Text style={[styles.loginMessage, {color: theme.text}]}>
            Please login to unlock access to previous webinars, recordings, and
            resources.
          </Text>

          <TouchableOpacity
            style={[styles.loginButton, {backgroundColor: COLORS.PRIMARY}]}
            onPress={() => navigation.navigate('login')}>
            <Text style={styles.loginButtonText}>Login Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (isLoading || isFetching) {
    return (
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={{color: theme.text, marginTop: 10}}>
          Loading previous webinars...
        </Text>
      </View>
    );
  }

  if (error || !data?.status) {
    return (
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <Text style={{color: theme.text}}>
          Failed to load webinars. Please try again later.
        </Text>
      </View>
    );
  }

  const webinars = data.webinars;

  return (
    <View style={[styles.wrapper, {backgroundColor: theme.background}]}>
      <FlatList
        data={webinars}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.container}
        renderItem={({item}) => (
          <View style={[styles.card, {backgroundColor: theme.inputBackground}]}>
            <Text style={[styles.title, {color: theme.text}]}>
              {item.webinar_topic}
            </Text>
            <Text style={[styles.date, {color: theme.text}]}>
              {item.webinar_date} • {item.webinar_time}
            </Text>

            <View style={styles.linksRow}>
              {item.webinar_recording && (
                <TouchableOpacity
                  style={styles.linkBtn}
                  onPress={() => setVideoUrl(item.webinar_recording)}>
                  <MaterialIcons
                    name="ondemand-video"
                    size={18}
                    color={COLORS.PRIMARY}
                  />
                  <Text
                    style={[
                      styles.linkText,
                      {color: COLORS.PRIMARY, marginLeft: 6},
                    ]}>
                    Watch Recording
                  </Text>
                </TouchableOpacity>
              )}

              {item.webinar_pdf && (
                <TouchableOpacity
                  style={styles.linkBtn}
                  onPress={() => setPdfUrl(item.webinar_pdf)}>
                  <MaterialIcons
                    name="picture-as-pdf"
                    size={18}
                    color={COLORS.PRIMARY}
                  />
                  <Text
                    style={[
                      styles.linkText,
                      {color: COLORS.PRIMARY, marginLeft: 6},
                    ]}>
                    View PDF
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />

      {/* Video modal */}
      <VideoPlayerModal
        visible={!!videoUrl}
        videoUrl={videoUrl}
        onClose={() => setVideoUrl(null)}
      />

      {/* PDF modal */}
      <PdfViewerModal
        visible={!!pdfUrl}
        pdfUrl={pdfUrl}
        onClose={() => setPdfUrl(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    padding: 16,
    paddingBottom: 32,
    paddingTop: 50,
  },
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 3},
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  date: {
    fontSize: 14,
    marginVertical: 4,
  },
  linksRow: {
    flexDirection: 'row',
    marginTop: 10,
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
  },

  loginText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  loginCard: {
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.12,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 10,

    width: '90%',
    maxWidth: 360,
  },

  lockIcon: {
    marginBottom: 16,
  },

  loginTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  loginMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },

  loginButton: {
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 12,
  },

  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default PreviousWebinarsScreen;
