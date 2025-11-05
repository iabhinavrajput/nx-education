// FilterButton.tsx
import React from 'react';
import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

const FilterButton = ({filter, isActive, onPress, isDarkMode}: any) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.filterBtn,
        {
          backgroundColor: isActive
            ? '#FDE4EA52'
            : isDarkMode
            ? '#1E1E1E'
            : '#F2F2F2',
          borderColor: isActive ? '#FDE4EA52' : 'transparent',
        },
      ]}>
      <View style={styles.filterBtnInner}>
        {filter === 'Live Now' && isActive && <View style={styles.greenDot} />}
        <Text
          style={[
            styles.filterText,
            {
              color: isActive ? '#F0597A' : isDarkMode ? '#FFFFFF' : '#666666',
            },
          ]}>
          {filter}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterBtn: {
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
  },
  filterBtnInner: {flexDirection: 'row', alignItems: 'center', gap: 6},
  greenDot: {width: 6, height: 6, borderRadius: 3, backgroundColor: 'green'},
  filterText: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default FilterButton;
