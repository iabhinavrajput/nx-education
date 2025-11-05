import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
} from 'react-native';
import {WebView} from 'react-native-webview';
import Orientation from 'react-native-orientation-locker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTheme} from '../../context/ThemeContext';

const ForexWebviewScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const {url, title} = route.params;

  const {theme} = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [isLandscape, navigation]);

  return (
    <View style={styles.container}>
      {/* Safe Header */}
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => {
              if (isLandscape) {
                Orientation.lockToPortrait();
                setIsLandscape(false);
              } else {
                navigation.goBack();
              }
            }}
            style={styles.iconBtn}>
            <Icon name="arrow-back" size={24} color="#d6336c" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title || 'Forex Tool'}</Text>
          <TouchableOpacity onPress={toggleOrientation} style={styles.iconBtn}>
            <Icon name="screen-rotation" size={24} color="#d6336c" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Loader */}
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#982F53" />
        </View>
      )}

      {/* WebView */}
      <WebView
        source={{uri: url}}
        style={styles.webview}
        onLoadEnd={() => setLoading(false)}
      />
    </View>
  );
};

export default ForexWebviewScreen;

// Style creator that uses current theme
const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    safeArea: {
      backgroundColor: theme.cardBackground,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: theme.cardBackground,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderColor,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
      flex: 1,
      textAlign: 'center',
    },
    iconBtn: {
      padding: 8,
    },
    webview: {
      flex: 1,
      backgroundColor: theme.background,
    },
    loaderContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
      zIndex: 999,
    },
  });
