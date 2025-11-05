// components/ThemedInput.tsx
import React from 'react';
import {Text, TextInput, View, StyleSheet, TextInputProps} from 'react-native';
import {useTheme} from '../../context/ThemeContext';

interface ThemedInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

const ThemedInput: React.FC<ThemedInputProps> = ({
  label,
  value,
  onChangeText,
  ...rest
}) => {
  const {theme} = useTheme();

  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, {color: theme.text}]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: '#F0597A',
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={theme.placeholderText}
        {...rest}
      />
    </View>
  );
};

export default ThemedInput;

const styles = StyleSheet.create({
  inputGroup: {
    width: 343,
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins',
    marginBottom: 8,
  },
  input: {
    width: 343,
    height: 56,
    borderRadius: 8,
    borderWidth: 0.5,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'Poppins',
  },
});
