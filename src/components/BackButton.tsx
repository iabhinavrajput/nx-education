import React from 'react';
import {TouchableOpacity, View, Image, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';

interface BackButtonProps {
  onPress?: () => void; // optional custom handler
  icon?: any; // optional custom icon
}

const BackButton: React.FC<BackButtonProps> = ({onPress, icon}) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.backButton}
      onPress={onPress || (() => navigation.goBack())}>
      <View style={styles.backIconWrapper}>
        <Image
          source={icon || require('../assets/icons/colorBackArrow.png')}
          style={styles.backIcon}
        />
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  backButton: {
    padding: 10,
    position: 'absolute',
    top: 40,
    left: 10,
    zIndex: 10,
  },
  backIconWrapper: {
    padding: 8,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
  },
  backIcon: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
});
