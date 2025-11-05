// components/LiveWebinarCard.tsx

import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../../context/ThemeContext';

interface LiveWebinarCardProps {
  title: string;
  date: string;
  duration: string;
  image: any;
  onJoinNow: () => void;
}

const LiveWebinarCard: React.FC<LiveWebinarCardProps> = ({
  title,
  date,
  duration,
  image,
  onJoinNow,
}) => {
  const {theme} = useTheme();

  return (
    <View style={styles.cardContainer}>
      <Image source={image} style={styles.cardImage} />
      <View style={styles.overlayContent}>
        <Text style={[styles.cardTitle, {color: theme.text}]}>{title}</Text>
        <TouchableOpacity onPress={onJoinNow} activeOpacity={0.8}>
          <LinearGradient
            colors={['#F0597A', '#982F53']}
            style={styles.joinButton}>
            <View style={styles.joinButtonInner}>
              <MaterialIcon
                name="videocam"
                size={18}
                color="#fff"
                style={styles.videoIcon}
              />
              <Text style={styles.joinButtonText}>Join Now</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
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
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
    marginRight: 12,
  },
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
  joinButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  videoIcon: {
    marginRight: 4,
  },
});

export default LiveWebinarCard;
