import React from 'react';
import {View, StyleSheet, ScrollView, Text} from 'react-native';
import {
  AccountSettingsSection,
  AppInfoSection,
  CustomInput,
  GradientHeader,
} from '../../components';
import ProfileCard from '../../components/ProfileCard';
import {useTheme} from '../../context/ThemeContext';

const UpdateEmailScreen: React.FC = () => {
  const {theme} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title="Update Email" />
      <View style={{marginBottom: 16}}>
        <CustomInput
          placeholder="example@gmail.com"
          keyboardType="email-address"
          placeholderTextColor={theme.placeholderText}
        />
      </View>
    </View>
  );
};

export default UpdateEmailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  versionText: {
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
});
