import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
} from 'react-native';
import {GradientHeader} from '../../components';
import {useTheme} from '../../context/ThemeContext';
import NotificationCard from '../../components/NotificationsCard';
import {useGetUnreadNotificationsQuery} from '../../services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';

const Notifications: React.FC = () => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const {data, error, isLoading} = useGetUnreadNotificationsQuery();
  const [notifications, setNotifications] = useState<any[]>([]); // local state to store notifications
  console.log('notificationdAPiResponse', error);
  const getFormattedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Save notifications data in AsyncStorage
  const saveNotificationsToStorage = async (notificationsData: any) => {
    try {
      await AsyncStorage.setItem(
        'notifications',
        JSON.stringify(notificationsData),
      );
    } catch (error) {
      console.log('Error saving data to AsyncStorage', error);
    }
  };

  // Load notifications data from AsyncStorage
  const loadNotificationsFromStorage = async () => {
    try {
      const savedData = await AsyncStorage.getItem('notifications');
      if (savedData) {
        setNotifications(JSON.parse(savedData)); // Update state with stored notifications
      }
    } catch (error) {
      console.log('Error loading data from AsyncStorage', error);
    }
  };

  // Handle the fetched data from API
  useEffect(() => {
    if (data) {
      setNotifications(data.notifications); // Update state with API data
      saveNotificationsToStorage(data.notifications); // Save the fetched data to AsyncStorage
    }
  }, [data]);

  // Load stored notifications when the component mounts
  useEffect(() => {
    loadNotificationsFromStorage();
  }, []);

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.notifications')} />

      <View style={{flex: 1}}>
        {isLoading && (
          <View style={[styles.centered, {backgroundColor: theme.background}]}>
            <ActivityIndicator size="large" color="#d6336c" />
          </View>
        )}

        {/* Display content after data is loaded */}
        {!isLoading && !error && notifications.length === 0 && (
          <Text style={{color: theme.subText}}>No notifications found.</Text>
        )}

        {!isLoading && !error && notifications.length > 0 && (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}>
            {notifications.map((notification: any) => (
              <View key={notification.id}>
                <Text style={[styles.dateText, {color: theme.subText}]}>
                  {getFormattedDate(notification.created_at)}
                </Text>

                <NotificationCard
                  title={notification.title}
                  highlightText={notification.body}
                  afterText=""
                  icon={require('../../assets/icons/noti.png')} // Replace with dynamic if needed
                />
              </View>
            ))}
          </ScrollView>
        )}

        {error && (
          <Text style={{color: 'red'}}>Failed to load notifications.</Text>
        )}
      </View>
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  dateText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    marginBottom: 12,
  },
});
