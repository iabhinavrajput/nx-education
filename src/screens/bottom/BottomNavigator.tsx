import React, {useState} from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  View,
  ScrollView,
  Linking,
  SafeAreaView,
} from 'react-native';
import {CurvedBottomBar} from 'react-native-curved-bottom-bar';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import Home from './Home';
import Webinar from './Webinar';
import Blogs from './Blogs';
import Help from './Help';
import {useTheme} from '../../context/ThemeContext';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'; // Import MaterialIcons
import HomeInactive from '../../assets/icons/bottomTabBar/solar/HomeInactive';
import {HomeActive} from '../../assets/icons/bottomTabBar/solar/HomeActive';
import {BlogActive} from '../../assets/icons/bottomTabBar/solar/BlogActive';
import BlogInactive from '../../assets/icons/bottomTabBar/solar/BlogInactive';
import HelpInactive from '../../assets/icons/bottomTabBar/solar/HelpInactive';
import HelpActive from '../../assets/icons/bottomTabBar/solar/HelpActive';
import {WebinarInactive} from '../../assets/icons/bottomTabBar/solar/WebinarInactive';
import WebinarActive from '../../assets/icons/bottomTabBar/solar/WebinarActive';
import GraphUp from '../../assets/icons/bottomTabBar/solar/GraphUp';
import {TradeNowCard} from '../../components';
import {useTranslation} from 'react-i18next';

export default function App() {
  const {t} = useTranslation();
  const tradeNowData = [
    {
      icon: require('../../assets/icons/action/tradeNowIcon.png'),
      ...t('tradeNow.cards.0', {returnObjects: true}),
      link: 'https://portal.nxgmarkets.com/',
    },
    {
      icon: require('../../assets/icons/action/demoAccountIcon.png'),
      ...t('tradeNow.cards.1', {returnObjects: true}),
      link: 'https://portal.nxgmarkets.com/trader/registration',
    },
    {
      icon: require('../../assets/icons/action/realAccountIcon.png'),
      ...t('tradeNow.cards.2', {returnObjects: true}),
      link: 'https://portal.nxgmarkets.com/trader/registration',
    },
  ];

  const {theme, isDarkMode} = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const getTabInfo = (routeName: string) => {
    switch (routeName) {
      case 'home':
        return {
          icon: HomeInactive,
          iconActive: HomeActive,
          label: 'Home',
        };
      case 'webinar':
        return {
          icon: WebinarInactive,
          iconActive: WebinarActive,
          label: 'Webinar',
        };
      case 'blogs':
        return {
          icon: BlogInactive,
          iconActive: BlogActive,
          label: 'Blogs',
        };
      case 'help':
        return {
          icon: HelpInactive,
          iconActive: HelpActive,
          label: 'Help',
        };
      default:
        return {icon: '', iconActive: '', label: ''};
    }
  };

  const _renderIcon = (routeName: string, selectedTab: string) => {
    const {icon: Icon, iconActive: IconActive} = getTabInfo(routeName);
    const isActive = routeName === selectedTab;
    const iconColor = isActive
      ? isDarkMode
        ? '#fff'
        : '#F0597A'
      : isDarkMode
      ? '#fff'
      : '#999';
    const iconStroke = isActive
      ? isDarkMode
        ? '#fff'
        : '#F0597A'
      : isDarkMode
      ? '#fff'
      : '#999';

    const SelectedIcon = isActive ? IconActive : Icon;

    return (
      <SelectedIcon
        width={26}
        height={26}
        fill={iconColor}
        stroke={iconStroke}
      />
    );
  };

  const renderTabBar = ({routeName, selectedTab, navigate}: any) => {
    const {label} = getTabInfo(routeName);
    const isActive = routeName === selectedTab;
    const labelColor = isDarkMode ? '#fff' : '#F0597A';

    return (
      <TouchableOpacity
        onPress={() => navigate(routeName)}
        style={styles.tabbarItem}>
        {_renderIcon(routeName, selectedTab)}
        {isActive && (
          <Text style={[styles.activeLabel, {color: labelColor}]}>{label}</Text>
        )}
      </TouchableOpacity>
    );
  };

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.mode === 'dark' ? '#000' : '#fff'},
      ]}>
      <CurvedBottomBar.Navigator
        type="UP"
        style={[styles.bottomBar]}
        shadowStyle={styles.shadow}
        height={60}
        circleWidth={50}
        bgColor={isDarkMode ? '#F0597A' : '#000'}
        initialRouteName="home"
        borderTopLeftRight
        renderCircle={({selectedTab, navigate}) => (
          <Animated.View style={styles.btnCircleUp}>
            <TouchableOpacity onPress={openModal}>
              <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.button}
                colors={['#F0597A', '#982F53']}>
                <GraphUp />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}
        tabBar={renderTabBar}>
        <CurvedBottomBar.Screen
          name="home"
          position="LEFT"
          component={Home}
          options={{headerShown: false}}
        />
        <CurvedBottomBar.Screen
          name="webinar"
          position="LEFT"
          component={Webinar}
          options={{headerShown: false}}
        />
        <CurvedBottomBar.Screen
          name="blogs"
          position="RIGHT"
          component={Blogs}
          options={{headerShown: false}}
        />
        <CurvedBottomBar.Screen
          name="help"
          position="RIGHT"
          component={Help}
          options={{headerShown: false}}
        />
      </CurvedBottomBar.Navigator>

      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={closeModal}>
        <View
          style={[
            styles.modalOverlay,
            {
              backgroundColor: isDarkMode
                ? 'rgba(0, 0, 0, 0.8)'
                : 'rgba(0, 0, 0, 0.5)',
            },
          ]}>
          <View
            style={[
              styles.modalContent,
              {backgroundColor: isDarkMode ? '#333' : '#fff'},
            ]}>
            <TouchableOpacity style={styles.closeModalBtn} onPress={closeModal}>
              <MaterialIcons
                name="close"
                size={30}
                color={isDarkMode ? '#fff' : '#000'}
              />
            </TouchableOpacity>
            {tradeNowData.map((item, index) => (
              <TradeNowCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                buttonText={item.buttonText}
                onPress={() => Linking.openURL(item.link)}
              />
            ))}
            =
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottomBar: {
    width: '100%', // Ensure full width
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  shadow: {
    shadowColor: '#DDDDDD',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    width: 60,
    alignItems: 'center',
  },
  btnCircleUp: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
    bottom: 14,
    shadowColor: '#000',
    overflow: 'hidden',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
  },
  tabbarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeLabel: {
    fontSize: 11,
    marginTop: 2,
    fontFamily: 'Poppins-Bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },

  modalText: {
    fontSize: 18,
    marginBottom: 20,
  },
  modalCloseBtn: {
    padding: 10,
    backgroundColor: '#F0597A',
    borderRadius: 5,
  },
  modalCloseText: {
    color: 'white',
    fontSize: 16,
  },
  modalContent: {
    width: '100%',
    height: '70%',
    position: 'absolute',
    bottom: 0,
    padding: 20,
    borderRadius: 26,
    alignItems: 'center',
  },
  closeModalBtn: {
    position: 'absolute',
    top: 6,
    right: 10,
    zIndex: 10, // Ensure the close button is above all content
  },
});
