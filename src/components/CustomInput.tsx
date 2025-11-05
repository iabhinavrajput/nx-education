import React, {useState} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';
import {COLORS} from '../theme/theme';

interface CustomInputProps extends TextInputProps {
  icon?: string;
  placeholder: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
  icon,
  placeholder,
  secureTextEntry,
  multiline,
  style,
  ...props
}) => {
  const {theme} = useTheme();
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const showToggle = secureTextEntry && !multiline;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.inputBackground,
          borderColor: theme.borderColor,
          alignItems: multiline ? 'flex-start' : 'center',
          height: multiline ? undefined : 56,
          paddingVertical: multiline ? 12 : 0,
        },
      ]}>
      {icon && (
        <Icon name={icon} size={20} color={theme.subText} style={styles.icon} />
      )}
      <TextInput
        {...props}
        placeholder={placeholder}
        multiline={multiline}
        secureTextEntry={secureTextEntry && !isPasswordVisible}
        placeholderTextColor={theme.placeholderText}
        style={[
          styles.input,
          {
            color: theme.text,
            fontFamily: 'Poppins-Regular',
            textAlignVertical: multiline ? 'top' : 'center',
            paddingTop: multiline ? (Platform.OS === 'ios' ? 10 : 8) : 0,
          },
          style,
        ]}
      />
      {showToggle && (
        <TouchableOpacity onPress={() => setPasswordVisible(prev => !prev)}>
          <Icon
            name={isPasswordVisible ? 'visibility' : 'visibility-off'}
            size={20}
            color={COLORS.PRIMARY}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    width: '100%',
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 10,
    marginTop: Platform.OS === 'ios' ? 6 : 0,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0, // ensures outer styles work properly
  },
});

export default CustomInput;
