import Toast from 'react-native-toast-message';

const showToast = (
  type: 'success' | 'error' | 'info',
  title: string,
  message: string,
) => {
  Toast.show({
    type: type, // 'success', 'error', 'info'
    text1: title,
    text2: message,
    position: 'top',
    visibilityTime: 3000,
    autoHide: true,
    topOffset: 50,
    bottomOffset: 40,
    swipeable: true,
  });
};

export default showToast;
