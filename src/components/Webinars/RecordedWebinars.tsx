import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../../context/ThemeContext';
import PdfViewerModal from '../PdfViwerModal';
import VideoPlayerModal from '../VideoPlayerModal'; // Import your VideoPlayerModal component

interface RecordedWebinarProps {
  item: {
    id: string;
    webinar_topic: string;
    formatted_date: string;
    webinar_time: string;
    recording_url: string;
    pdf_url: string;
  };
}

const RecordedWebinar: React.FC<RecordedWebinarProps> = ({item}) => {
  const {theme} = useTheme();
  const [isPdfModalVisible, setPdfModalVisible] = useState(false);
  const [isVideoModalVisible, setVideoModalVisible] = useState(false); // State for video modal visibility

  const openPdfModal = () => {
    setPdfModalVisible(true); // Show the PDF modal
  };

  const closePdfModal = () => {
    setPdfModalVisible(false); // Close the PDF modal
  };

  const openVideoModal = () => {
    setVideoModalVisible(true); // Open the video player modal
  };

  const closeVideoModal = () => {
    setVideoModalVisible(false); // Close the video player modal
  };

  return (
    <View
      key={item.id}
      style={[
        styles.recordedCard,
        {borderColor: theme.cardBorder, flexDirection: 'row'},
      ]}>
      <Image
        source={{
          uri: 'https://media.istockphoto.com/id/1317154462/photo/video-business-meeting.jpg?s=612x612&w=0&k=20&c=OfBgFV-_4fWZ9xZoSURULUqqMQnUw84gcGb3yyBtCzU=',
        }}
        style={styles.recordedImage}
      />
      <View style={styles.recordedInfo}>
        <Text style={[styles.recordedTitle, {color: theme.text}]}>
          {item.webinar_topic}
        </Text>
        <Text style={[styles.recordedTime, {color: theme.subText}]}>
          {item.formatted_date} | {item.webinar_time}
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={openVideoModal} // Open the video modal on press
            style={[styles.watchButtonInner, styles.primaryButton]}>
            <MaterialIcon name="play-arrow" size={16} color="#fff" />
            <Text style={styles.watchButtonText}>Watch</Text>
          </TouchableOpacity>

          {/* View PDF Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={openPdfModal}
            style={[styles.watchButtonInner, styles.primaryButton]}>
            <MaterialIcon name="description" size={16} color="#fff" />
            <Text style={styles.watchButtonText}>PDF</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* PDF Viewer Modal */}
      <PdfViewerModal
        visible={isPdfModalVisible}
        pdfUrl={item.pdf_url}
        onClose={closePdfModal}
      />

      {/* Video Player Modal */}
      <VideoPlayerModal
        visible={isVideoModalVisible}
        videoUrl={item.recording_url} // Pass the recording URL here
        onClose={closeVideoModal} // Close the video modal
      />
    </View>
  );
};

const styles = StyleSheet.create({
  recordedCard: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    flexDirection: 'row',
    margin: 10,

    alignItems: 'center',
  },
  recordedImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  recordedInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  recordedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'Poppins-Bold',
  },
  recordedTime: {
    fontSize: 12,
    marginBottom: 8,
    fontFamily: 'Poppins',
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  watchButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 30,
    justifyContent: 'center',
    backgroundColor: '#F0597A',
    elevation: 4,
  },
  primaryButton: {
    maxWidth: '48%',
  },
  watchButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8,
    textTransform: 'capitalize',
  },
});

export default RecordedWebinar;
