import { Platform, Linking, Alert } from 'react-native';
import DeviceInfo from 'react-native-device-info';

export const sendFeedbackEmail = async () => {
    const recipient = 'rohitrai275101@gmail.com';
    const subject = `${Platform.OS.toUpperCase()} Feedback`;

    // Get device info
    const deviceInfo = `
  Brand: ${DeviceInfo.getBrand()}
  Model: ${DeviceInfo.getModel()}
  System Version: ${DeviceInfo.getSystemVersion()}
  Device ID: ${DeviceInfo.getUniqueId()}
  App Version: ${await DeviceInfo.getVersion()}
  Build Number: ${await DeviceInfo.getBuildNumber()}
  `;

    const body = `Hi,\n\nI want to report an issue.\n\nDevice Info:\n${deviceInfo}\n\n`;

    // Construct the email URI
    const emailUrl = `mailto:${recipient}?subject=${encodeURIComponent(
        subject
    )}&body=${encodeURIComponent(body)}`;

    try {
        await Linking.openURL(emailUrl);
    } catch (error) {
        console.error('Error opening email client:', error);
        Alert.alert(
            'No Email App Found',
            'Please install an email app like Gmail or Outlook to send feedback.',
            [{ text: 'OK' }]
        );
    }
};
