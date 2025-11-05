import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';

const {width} = Dimensions.get('window');

interface AttachmentOptionsModalProps {
  isVisible: boolean;
  onClose: () => void;
  onUploadImage: () => void;
  onUploadFile: () => void;
  onBrowseDevice: () => void;
}

const AttachmentOptionsModal = ({
  isVisible,
  onClose,
  onUploadImage,
  onUploadFile,
  onBrowseDevice,
}: AttachmentOptionsModalProps) => {
  const {theme} = useTheme();
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      style={styles.modal}>
      <View style={[styles.modalContent, {backgroundColor: theme.background}]}>
        <TouchableOpacity style={styles.option} onPress={onUploadImage}>
          {/* <Image
            source={require('../assets/gallery.png')}
            style={styles.icon}
          /> */}
          <Text style={[styles.textOption, {color: theme.text}]}>
            Upload Image
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onUploadFile}>
          <Icon name="attach-file" size={30} color={theme.text} />
          <Text style={[styles.textOption, {color: theme.text}]}>
            Upload File
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onBrowseDevice}>
          <Icon name="folder-open" size={30} color={theme.text} />
          <Text style={[styles.textOption, {color: theme.text}]}>
            Browse Device
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default AttachmentOptionsModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    width: width,
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    width: 30,
    height: 30,
    marginRight: 15,
  },
  textOption: {
    fontSize: 16,
  },
});
