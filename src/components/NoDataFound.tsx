import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {useTheme} from '../context/ThemeContext';

const NoDataFound = ({onPress}: {onPress: () => void}) => {
  const {theme} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <Image
        source={require('../assets/noData.gif')} // Replace with your actual path
        style={styles.gif}
        resizeMode="contain"
      />
      <Text style={[styles.text, {color: theme.subText}]}>
        No Live Preview Available
      </Text>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        style={[styles.button, {backgroundColor: theme.noData}]}>
        <Text style={styles.buttonText}>Check upcoming session</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  gif: {
    width: 300,
    height: 300,
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#FCD9DF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
  },
  buttonText: {
    color: '#F0597A',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default NoDataFound;
