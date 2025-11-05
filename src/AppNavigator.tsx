import * as React from 'react';
import {Text, View, StyleSheet, Linking} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import {useTheme} from './context/ThemeContext'; // Adjust path if needed

import {
  About,
  AccountScreen,
  BlogDetails,
  BlogDetailsScreen,
  ChatWithMentor,
  ContactSupport,
  Disclaimer,
  ForexWebviewScreen,
  ForgotPassword,
  ForgotPasswordOtp,
  LoginScreen,
  MyProfileScreen,
  NewEmail,
  NewEmailOtp,
  NewPasswordSetup,
  Notifications,
  OnBaordingScreen,
  OtpScreen,
  ParentScreen,
  PrivacyPolicy,
  RegisterScreen,
  ResetPassword,
  SettingsScreen,
  SplashScreen,
  TnC,
  UpdateEmail,
  VerifyOtp,
  WebViewScreen,
} from './screens';

const Stack = createStackNavigator();
const AppNavigator = () => {
  const linking = {
    prefixes: [
      'myapp://', // Replace "myapp" with the scheme your app uses
      'https://www.yourwebsite.com',
      'https://yourwebsite.com',
    ],
    config: {
      screens: {
        Splash: '',
        ParentScreen: 'parent',
        AccountScreen: 'account',
        blogdetails: 'blogdetails/:blogId', // This should match the deep link you want to use
        // Add other screens as needed
      },
    },
  };

  React.useEffect(() => {
    const handleDeepLink = event => {
      const url = event.url; // Event URL

      // Manually parse the URL
      if (url) {
        const {path, queryParams} = parseDeepLinkUrl(url);
        console.log('Deep link received:', path, queryParams);
      }
    };

    // Listen for deep links when app is running
    Linking?.addEventListener('url', handleDeepLink);

    // Handle deep link on initial launch (cold start)
    const getInitialURL = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        const {path, queryParams} = parseDeepLinkUrl(initialUrl);
        console.log('Initial deep link received:', path, queryParams);
      }
    };

    getInitialURL(); // Check for initial deep link

    return () => {
      // Cleanup listener when component unmounts
      Linking.removeListener('url', handleDeepLink);
    };
  }, []);

  // Function to manually parse the deep link URL
  const parseDeepLinkUrl = url => {
    // For example, "myapp://blogdetails/12345"
    const parts = url.replace('myapp://', '').split('/'); // Remove scheme and split by "/"
    const path = parts[0]; // First part is the path (blogdetails)
    const queryParams = parts.slice(1); // The remaining parts are query params (blogId)

    return {
      path,
      queryParams: queryParams.length ? queryParams : null, // For queryParams, return null if none found
    };
  };

  const {theme} = useTheme();

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {/* Splash Screen */}
        <Stack.Screen name="Splash" component={SplashScreen} />

        {/* ParentScreen contains BottomNavigator */}
        <Stack.Screen name="parent" component={ParentScreen} />
        <Stack.Screen name="settings" component={SettingsScreen} />

        <Stack.Screen
          name="account"
          component={AccountScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="login"
          component={LoginScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="register"
          component={RegisterScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="myprofile"
          component={MyProfileScreen}
          options={{
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            transitionSpec: {
              open: {
                animation: 'timing',
                config: {duration: 600}, // Slow open
              },
              close: {
                animation: 'timing',
                config: {duration: 600}, // Slow close
              },
            },
            cardStyleInterpolator: ({current, layouts}) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-layouts.screen.width, 0], // Move from left to right
                      }),
                    },
                  ],
                },
              };
            },
          }}
        />

        <Stack.Screen
          name="notifications"
          component={Notifications}
          options={{
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            transitionSpec: {
              open: {
                animation: 'timing',
                config: {duration: 600}, // Slow open
              },
              close: {
                animation: 'timing',
                config: {duration: 600}, // Slow close
              },
            },
            cardStyleInterpolator: ({current, layouts}) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [layouts.screen.width, 0],
                      }),
                    },
                  ],
                },
              };
            },
          }}
        />

        <Stack.Screen
          name="aboutusscreen"
          component={About}
          options={{
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            transitionSpec: {
              open: {
                animation: 'timing',
                config: {duration: 600}, // Slow open
              },
              close: {
                animation: 'timing',
                config: {duration: 600}, // Slow close
              },
            },
            cardStyleInterpolator: ({current, layouts}) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-layouts.screen.width, 0], // Move from left to right
                      }),
                    },
                  ],
                },
              };
            },
          }}
        />

        <Stack.Screen
          name="privacyscreen"
          component={PrivacyPolicy}
          options={{
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            transitionSpec: {
              open: {
                animation: 'timing',
                config: {duration: 600}, // Slow open
              },
              close: {
                animation: 'timing',
                config: {duration: 600}, // Slow close
              },
            },
            cardStyleInterpolator: ({current, layouts}) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-layouts.screen.width, 0], // Move from left to right
                      }),
                    },
                  ],
                },
              };
            },
          }}
        />
        <Stack.Screen
          name="tncscreen"
          component={TnC}
          options={{
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            transitionSpec: {
              open: {
                animation: 'timing',
                config: {duration: 600}, // Slow open
              },
              close: {
                animation: 'timing',
                config: {duration: 600}, // Slow close
              },
            },
            cardStyleInterpolator: ({current, layouts}) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-layouts.screen.width, 0], // Move from left to right
                      }),
                    },
                  ],
                },
              };
            },
          }}
        />

        <Stack.Screen
          name="disclaimerscreen"
          component={Disclaimer}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="blogdetails"
          component={BlogDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="chatwithmentorscreen"
          component={ChatWithMentor}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="emailupdate"
          component={UpdateEmail}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="webview"
          component={WebViewScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="otpscreen"
          component={OtpScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="forgotpassword"
          component={ForgotPassword}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="setnewpassword"
          component={NewPasswordSetup}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="forgotpasswordotp"
          component={ForgotPasswordOtp}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="onboardingscreen"
          component={OnBaordingScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="resetpassword"
          component={ResetPassword}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="verifyotp"
          component={VerifyOtp}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="newemail"
          component={NewEmail}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="contactsupport"
          component={ContactSupport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="newemailotp"
          component={NewEmailOtp}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="privacypolicy"
          component={PrivacyPolicy}
          options={{
            headerShown: true,
            title: 'Privacy Policy',
            headerStyle: {
              backgroundColor: theme.background,
            },
            headerTintColor: theme.text,
            headerTitleStyle: {
              fontWeight: 'bold',
              color: theme.text,
            },
          }}
        />
        <Stack.Screen
          name="forexwebviewscreen"
          component={ForexWebviewScreen}
          options={{title: 'Forex Tool'}}
        />
        {/* Other Screens */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  container: {},
});
