import React from 'react';
import {Modal, View, StyleSheet, TouchableOpacity, Text} from 'react-native';
import Pdf from 'react-native-pdf';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';

interface Props {
  visible: boolean;
  pdfUrl: string | null;
  onClose: () => void;
}

const PdfViewerModal: React.FC<Props> = ({visible, pdfUrl, onClose}) => {
  const {theme} = useTheme();

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={[styles.container, {backgroundColor: theme.background}]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color={theme.text} />
            <Text style={[styles.backText, {color: theme.text}]}>Back</Text>
          </TouchableOpacity>
        </View>

        {pdfUrl ? (
          <Pdf
            source={{uri: pdfUrl, cache: true}}
            style={styles.pdf}
            trustAllCerts={false}
          />
        ) : (
          <Text style={{color: theme.text}}>PDF not available</Text>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    marginLeft: 8,
  },
  pdf: {
    flex: 1,
    width: '100%',
  },
});

export default PdfViewerModal;
