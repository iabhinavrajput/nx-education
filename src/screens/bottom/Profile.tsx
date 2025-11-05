import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../../context/ThemeContext';
import {COLORS, SPACING, FONTSIZE} from '../../theme/theme';
import {useGetRegisteredWebinarsQuery} from '../../services/webinar';

const RegisteredWebinarsScreen = () => {
  const {theme} = useTheme();
  const {data, isLoading, error} = useGetRegisteredWebinarsQuery();
  console.log('Webinarsdata', data);
  const renderItem = ({item}) => (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card ?? theme.background,
          borderColor: theme.mode === 'dark' ? '#333' : '#ddd',
        },
      ]}>
      <Text style={[styles.topic, {color: theme.text}]}>
        {item.webinar_topic}
      </Text>
      <View style={styles.row}>
        <Icon name="event" size={20} color={theme.text} />
        <Text style={[styles.detailText, {color: theme.text}]}>
          {item.webinar_date} at {item.webinar_time}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.button, {backgroundColor: COLORS.PRIMARY}]}
        onPress={() => {}}>
        <Text style={styles.buttonText}>Join Webinar</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <View style={[styles.centered, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    );
  }

  if (error || !data?.webinars?.length) {
    return (
      <View style={[styles.centered, {backgroundColor: theme.background}]}>
        <Icon name="event-busy" size={80} color={theme.text} />
        <Text style={[styles.emptyText, {color: theme.text}]}>
          No registered webinars found.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <FlatList
        data={data.webinars}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{padding: SPACING.space_20}}
      />
    </View>
  );
};

export default RegisteredWebinarsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
  },
  card: {
    borderRadius: SPACING.space_12,
    padding: SPACING.space_16,
    marginBottom: SPACING.space_16,

    // Minimal shadow (optional)
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
    elevation: 2,

    // Light border for subtle depth
    borderWidth: 1,
  },
  topic: {
    fontSize: FONTSIZE.size_18,
    fontWeight: '600',
    marginBottom: SPACING.space_8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.space_12,
  },
  detailText: {
    fontSize: FONTSIZE.size_14,
    marginLeft: SPACING.space_8,
  },
  button: {
    paddingVertical: SPACING.space_10,
    borderRadius: SPACING.space_8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: FONTSIZE.size_14,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.space_20,
  },
  emptyText: {
    fontSize: FONTSIZE.size_16,
    marginTop: SPACING.space_12,
    textAlign: 'center',
    opacity: 0.8,
  },
});
