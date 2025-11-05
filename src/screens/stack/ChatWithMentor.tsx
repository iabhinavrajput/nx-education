import React, {useEffect, useState, useTransition} from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {
  useGetUserMessagesQuery,
  useSendMessageMutation,
} from '../../services/auth';
import {launchImageLibrary} from 'react-native-image-picker';
import {CustomInput, GradientHeader} from '../../components';
import AttachmentOptionsModal from '../../components/AttachmentModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';

const ChatWithMentor = () => {
  const {theme, isDarkMode} = useTheme();
  const {t} = useTranslation();
  const [userId, setUserId] = useState(null);
  const [isAttachmentModalVisible, setAttachmentModalVisible] =
    React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState(null);

  const [messageText, setMessageText] = React.useState(''); // State for message text
  const scrollViewRef = React.useRef(null);
  const {data, error, isLoading, refetch} = useGetUserMessagesQuery();

  const messages = data?.messages || [];
  const [sendMessage, {isLoading: isSendingMessage}] = useSendMessageMutation();
  useEffect(() => {
    const getUserIdFromStorage = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        const parsed = JSON.parse(userData);
        if (parsed?.user_id) {
          setUserId(String(parsed.user_id)); // Ensure string for comparison
        }
      } catch (e) {
        console.error('Failed to load user ID from storage:', e);
      }
    };
    getUserIdFromStorage();
  }, []);

  console.log('userId from async', userId);
  const renderMessage = message => {
    const isCurrentUser = message.sender_id === userId;
    const isText = message.message_type === 'text';
    const bubbleStyle = {
      backgroundColor: isCurrentUser
        ? isDarkMode
          ? '#2E7D32'
          : '#DCF8C6' // greenish in both modes
        : isDarkMode
        ? '#444'
        : '#F1F1F1', // darker in dark mode
      padding: 10,
      borderRadius: 12,
      borderTopRightRadius: isCurrentUser ? 0 : 12,
      borderTopLeftRadius: isCurrentUser ? 12 : 0,
      maxWidth: '75%',
    };
    const textColor = isDarkMode ? '#fff' : '#000';

    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          {justifyContent: isCurrentUser ? 'flex-end' : 'flex-start'},
        ]}>
        <View style={bubbleStyle}>
          {isText ? (
            <Text style={{color: textColor, fontSize: 15}}>
              {message.message}
            </Text>
          ) : message.message_type === 'image' ? (
            <Image
              source={{uri: message.file_url}}
              style={styles.imageMsg}
              resizeMode="cover"
            />
          ) : message.message_type === 'file' ? (
            <TouchableOpacity onPress={() => Linking.openURL(message.file_url)}>
              <Text style={{color: theme.primary, fontSize: 15}}>
                📎 {message.message}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  };

  const handleImagePick = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else {
          const asset = response.assets[0];
          console.log('Picked image:', asset);
          setSelectedImage({
            uri: asset.uri,
            name: asset.fileName || 'image.jpg',
            type: asset.type,
          });
        }
      },
    );
  };

  const handleSend = async () => {
    if (!messageText.trim() && !selectedImage) {
      return;
    }

    const sender_id = userId;

    if (selectedImage) {
      try {
        const response = await sendMessage({
          sender_id,
          message: null, // No text message, as we are sending an image
          file: selectedImage, // Pass the selected image
        }).unwrap();

        console.log('API Response:', response); // Log the API response

        setMessageText(''); // Clear the message text
        setSelectedImage(null); // Clear the selected image after sending
      } catch (error) {
        console.error('Error sending image:', error);
      }
    } else if (messageText.trim()) {
      // If no image, just send the text message
      try {
        const response = await sendMessage({
          sender_id,
          message: messageText, // Send the text message
          file: null, // No file attachment
        }).unwrap();

        console.log('API Response:', response); // Log the API response

        setMessageText(''); // Clear the input after sending
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      refetch(); // re-call the API every 10 seconds
    }, 3000); // 10000 ms = 10 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [refetch]);
  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.chatWithMentor')} />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollArea}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({animated: true})
          }>
          {isLoading ? (
            <Text style={{color: theme.text}}>Loading messages...</Text>
          ) : error ? (
            <Text style={{color: theme.text}}>Failed to load messages.</Text>
          ) : (
            messages.map(renderMessage)
          )}
        </ScrollView>

        {/* Input Area (Fixed at Bottom) */}
        <View
          style={[
            styles.msgWrapper,
            {backgroundColor: isDarkMode ? '#333' : theme.inputBackground},
          ]}>
          {selectedImage && (
            <View style={{marginBottom: 8}}>
              <Image
                source={{uri: selectedImage.uri}}
                style={{width: 100, height: 100, borderRadius: 10}}
              />
              <TouchableOpacity
                onPress={() => setSelectedImage(null)}
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  borderRadius: 10,
                  padding: 4,
                }}>
                <Text style={{color: 'white', fontSize: 12}}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.msgRow}>
            <View style={{position: 'relative', flex: 1}}>
              <CustomInput
                placeholder="Type your message"
                keyboardType="default"
                value={messageText} // Bind input field to messageText state
                onChangeText={setMessageText} // Update state on text change
                placeholderTextColor={
                  isDarkMode ? '#B0B0B0' : theme.placeholderText
                }
              />
              <TouchableOpacity
                style={styles.sendBtn}
                onPress={handleSend} // Call the handleSend function on button click
              >
                <Image
                  source={require('../../assets/send.png')}
                  width={24}
                  height={24}
                  style={{aspectRatio: 1}}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.addWrapper}
              onPress={handleImagePick}>
              <Text
                style={[styles.addIcon, {color: isDarkMode ? '#fff' : '#000'}]}>
                +
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Attachment Modal */}
      <AttachmentOptionsModal
        isVisible={isAttachmentModalVisible}
        onClose={() => setAttachmentModalVisible(false)}
        onUploadImage={handleImagePick} // Use handleImagePick here
        onUploadFile={() => console.log('Upload File')}
        onBrowseDevice={() => console.log('Browse Device')}
      />
    </View>
  );
};

export default ChatWithMentor;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  chatContent: {
    paddingBottom: 100,
    paddingTop: 10,
  },
  messageContainer: {
    flexDirection: 'row',
    marginVertical: 6,
  },
  userBubble: {
    maxWidth: '75%',
    backgroundColor: '#DCF8C6',
    padding: 10,
    borderRadius: 12,
    borderTopRightRadius: 0,
  },
  mentorBubble: {
    maxWidth: '75%',
    backgroundColor: '#F1F1F1',
    padding: 10,
    borderRadius: 12,
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: 15,
  },

  msgWrapper: {
    padding: 10,
    borderTopWidth: 0.5,
    borderColor: '#ccc',
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 50,
    borderRadius: 8,
    borderWidth: 0.5,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  sendBtn: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{translateY: -12}],
  },
  addWrapper: {
    width: 50,
    height: 50,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0597A',
  },
  addIcon: {
    fontSize: 30,
    fontWeight: '600',
  },
  imageMsg: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },

  imageBubble: {
    padding: 0,
    backgroundColor: 'transparent', // Optional: Remove background color
    borderRadius: 12,
    overflow: 'hidden', // Ensure image stays inside bubble
  },
});
