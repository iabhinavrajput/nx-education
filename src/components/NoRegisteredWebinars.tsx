// src/components/NoRegisteredWebinars.tsx
import React, {useEffect, useRef} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Animated} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';
import {COLORS, FONTSIZE, SPACING} from '../theme/theme';

const NoRegisteredWebinars = ({navigation}) => {
  const {theme} = useTheme();
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <Icon
        name="event-busy"
        size={80}
        color={theme.text}
        style={styles.icon}
      />

      <Text style={[styles.title, {color: theme.text}]}>
        No Webinars Scheduled Yet!
      </Text>

      <Text style={[styles.subtitle, {color: theme.text}]}>
        Stay tuned for exciting webinars. Meanwhile, explore our other
        resources.
      </Text>

      <TouchableOpacity
        style={[styles.button, {backgroundColor: COLORS.PRIMARY}]}
        onPress={() => navigation.navigate('tools')}>
        <Text style={[styles.buttonText, {color: theme.text}]}>
          Explore Webinars
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NoRegisteredWebinars;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_20,
  },
  settingsIcon: {
    position: 'absolute',
    top: SPACING.space_20,
    right: SPACING.space_20,
  },
  icon: {
    marginBottom: SPACING.space_20,
  },
  title: {
    fontSize: FONTSIZE.size_20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING.space_10,
  },
  subtitle: {
    fontSize: FONTSIZE.size_16,
    textAlign: 'center',
    marginBottom: SPACING.space_20,
    opacity: 0.7,
  },
  button: {
    paddingVertical: SPACING.space_12,
    paddingHorizontal: SPACING.space_24,
    borderRadius: SPACING.space_10,
    marginTop: SPACING.space_10,
  },
  buttonText: {
    fontSize: FONTSIZE.size_16,
    fontWeight: 'bold',
  },
});
