import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import {WebView} from 'react-native-webview';
import Orientation from 'react-native-orientation-locker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../../context/ThemeContext';
import {useNavigation} from '@react-navigation/native';
import {COLORS} from '../../theme/theme';
import {ActivityIndicatorGradient} from '../../components';

const WebViewScreen = ({route}: any) => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {title, url} = route.params;
  const [isLandscape, setIsLandscape] = useState(false);
  const [loading, setLoading] = useState(true);

  const toggleOrientation = () => {
    if (isLandscape) {
      Orientation.lockToPortrait();
    } else {
      Orientation.lockToLandscape();
    }
    setIsLandscape(!isLandscape);
  };

  useEffect(() => {
    const backAction = () => {
      if (isLandscape) {
        Orientation.lockToPortrait();
        setIsLandscape(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [isLandscape]);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>{title}</Text>
        <TouchableOpacity onPress={toggleOrientation} style={styles.iconBtn}>
          <Icon name={'screen-rotation'} size={24} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>

      <WebView
        source={{uri: url}}
        style={styles.webview}
        onLoadEnd={() => setLoading(false)}
      />
    </View>
  );
};

export default WebViewScreen;

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: theme.color,
    },
    header: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
    },
    iconBtn: {
      padding: 8,
    },
    webview: {
      flex: 1,
    },
    loaderContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 999,
      backgroundColor: theme.background,
    },
  });
