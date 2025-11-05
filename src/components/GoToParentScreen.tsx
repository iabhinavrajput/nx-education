import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const GoToParentScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.replace('myprofile')}>
        <Text style={styles.text}>🚀 Go to Parent Screen</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // change if using themes
  },
  text: {
    fontSize: 18,
    color: '#F0597A',
    fontWeight: 'bold',
  },
});

export default GoToParentScreen;
