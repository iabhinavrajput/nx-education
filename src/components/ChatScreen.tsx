import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';

const ChatScreen = () => {
  const {theme} = useTheme();
  return (
    <View style={styles.container}>
      {/* Date Separator */}
      <View style={styles.dateContainer}>
        <View style={[styles.line, {backgroundColor: theme.subText}]} />

        {/* {[styles.title, {color: theme.text}]} */}
        <Text style={[styles.dateText, {color: theme.subText}]}>
          14 April, 2025
        </Text>

        <View style={[styles.line, {backgroundColor: theme.subText}]} />
      </View>

      {/* Mentor Message Card */}
      <View
        style={[
          styles.mentorCard,
          {
            backgroundColor: theme.background,
            borderColor: theme.subText,
          },
        ]}>
        <View style={styles.mentorHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.statusDot} />
            <Icon
              name="person" // changed from "profile"
              size={24}
              color="#fff"
              style={styles.avatarIcon}
            />
          </View>
          <View>
            <Text style={[styles.mentorName, {color: theme.text}]}>
              John Doe <Text style={styles.dot}>.</Text>{' '}
              <Text style={styles.role}>Mentor</Text>
            </Text>
            <Text style={styles.mentorSubText}>
              Send your query we’re here to help you
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.timeText}>11:00 am</Text>

      {/* User Message Bubble */}
      <View style={styles.userBubbleContainer}>
        <View style={styles.bubble}>
          <Text style={styles.userName}>Alex</Text>
          <Text style={styles.messageText}>Hello!</Text>
        </View>
        <View style={styles.bubbleTimeRow}>
          <Text style={styles.bubbleTime}>11:30 am</Text>
          <Icon name="check" size={16} color="#777" style={{marginLeft: 4}} />
        </View>
      </View>
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#eee',
  },
  dateText: {
    marginHorizontal: 10,

    fontSize: 13,
    fontFamily: 'Poppins-Regular',
  },
  mentorCard: {
    borderRadius: 12,

    borderWidth: 0.5,
    padding: 12,
    marginBottom: 8,
  },
  mentorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fbb6ce',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    position: 'relative',
  },
  statusDot: {
    width: 8,
    height: 8,
    backgroundColor: 'green',
    borderRadius: 4,
    position: 'absolute',
    top: 4,
    right: 4,
    borderWidth: 1,
    borderColor: '#fff',
  },
  avatarIcon: {
    marginTop: 2,
  },
  mentorName: {
    fontWeight: '600',
    fontSize: 14,
    color: '#111',
    fontFamily: 'Poppins-SemiBold',
  },
  dot: {
    fontWeight: 'bold',
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
  },
  role: {
    color: '#C13584',
    fontFamily: 'Poppins-Regular',
  },
  mentorSubText: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
    fontFamily: 'Poppins-Regular',
  },
  timeText: {
    fontSize: 13,
    color: '#555',
    marginVertical: 8,
    marginLeft: 4,
    fontFamily: 'Poppins-Regular',
  },
  userBubbleContainer: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  bubble: {
    backgroundColor: '#ffe4ec',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    maxWidth: '70%',
  },
  userName: {
    fontSize: 13,
    color: '#C13584',
    fontWeight: '600',
    marginBottom: 2,
    fontFamily: 'Poppins-SemiBold',
  },
  messageText: {
    fontSize: 15,
    color: '#222',
    fontFamily: 'Poppins-Regular',
  },
  bubbleTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginRight: 6,
  },
  bubbleTime: {
    fontSize: 12,
    color: '#777',
    fontFamily: 'Poppins-Regular',
  },
});
