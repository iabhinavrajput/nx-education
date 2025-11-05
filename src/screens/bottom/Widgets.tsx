import React, {useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../../context/ThemeContext';
import {useNavigation} from '@react-navigation/native';
import {COLORS} from '../../theme/theme';

const widgetsData = [
  {
    title: 'Currency Converter',
    icon: 'sync-alt',
    url: 'https://widgets.fxsignals.ae/currencyconverter.html',
  },
  {
    title: 'FX Cross Rates',
    icon: 'bar-chart',
    url: 'https://widgets.fxsignals.ae/fxcrossrates.html',
  },
  {
    title: 'Pip Calculator',
    icon: 'calculate',
    url: 'https://widgets.fxsignals.ae/pipcalculator.html',
  },
  {
    title: 'Forex Market Hours',
    icon: 'schedule',
    url: 'https://widgets.fxsignals.ae/forexmarkethours.html',
  },
  {
    title: 'Profit Calculator',
    icon: 'trending-up',
    url: 'https://widgets.fxsignals.ae/profitcalculator.html',
  },
  {
    title: 'Margin Requirements',
    icon: 'account-balance',
    url: 'https://widgets.fxsignals.ae/marginrequirements.html',
  },
  {
    title: 'Overnight Swaps',
    icon: 'nights-stay',
    url: 'https://widgets.fxsignals.ae/overnightswaps.html',
  },
  {
    title: 'Position Size Calculator',
    icon: 'square-foot',
    url: 'https://widgets.fxsignals.ae/positionsizecalculator.html',
  },
  {
    title: 'Analysis',
    icon: 'show-chart',
    url: 'https://webapp.autochartist.com/componentcontainer/broker.php?broker_id=898&user=email&logintoken=e327c5563275c73ff5b4a8cc6f924d0d&expire=1759269600&account_type=LIVE&locale=en_GB',
  },
];

const screenWidth = Dimensions.get('window').width;

const WidgetsScreen = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();

  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderItem = ({item}: any) => {
    const scale = new Animated.Value(1);

    const handlePressIn = () => {
      Animated.spring(scale, {
        toValue: 0.96,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View style={[{transform: [{scale}]}, styles.animatedWrap]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('webview', {
              title: item.title,
              url: item.url,
            })
          }
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.card}>
          <View style={styles.left}>
            <Icon name={item.icon} size={24} color={COLORS.PRIMARY} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <Icon name="arrow-forward-ios" size={18} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={[styles.container]}>
      <Text style={styles.heading}>Widgets</Text>
      <FlatList
        data={widgetsData}
        renderItem={renderItem}
        keyExtractor={item => item.title}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default WidgetsScreen;

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    heading: {
      fontSize: 26,
      fontWeight: '700',
      marginHorizontal: 20,
      marginTop: 20,
      marginBottom: 10,
      color: theme.text,
    },
    listContainer: {
      paddingHorizontal: 20,
      paddingBottom: 30,
      flexGrow: 1,
    },
    animatedWrap: {
      marginBottom: 14,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.inputBackground,
      borderRadius: 18,
      paddingVertical: 18,
      paddingHorizontal: 20,
      shadowColor: theme.mode === 'dark' ? '#000' : '#aaa',
      shadowOpacity: 0.08,
      shadowRadius: 8,
      shadowOffset: {width: 0, height: 3},
      elevation: 4,
      width: '100%',
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 16,
      color: theme.text,
    },
  });
