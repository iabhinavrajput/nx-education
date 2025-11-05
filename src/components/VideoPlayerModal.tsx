import React from 'react';
import {Modal, StyleSheet, View, TouchableOpacity} from 'react-native';
import Video from 'react-native-video';
import {useTheme} from '../context/ThemeContext';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface VideoPlayerModalProps {
  visible: boolean;
  videoUrl: string | null;
  onClose: () => void;
}

const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  visible,
  videoUrl,
  onClose,
}) => {
  const {theme} = useTheme();

  if (!videoUrl) return null;

  return (
    <Modal animationType="slide" visible={visible} transparent>
      <View
        style={[styles.modalContainer, {backgroundColor: theme.background}]}>
        <View style={styles.videoWrapper}>
          <Video
            source={{uri: videoUrl}}
            style={styles.video}
            controls
            resizeMode="contain"
            paused={false}
          />
        </View>

        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <MaterialIcons name="close" size={28} color={theme.primary} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  videoWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  closeBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'transparent',
  },
});

export default VideoPlayerModal;
