import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../context/ThemeContext';

const levels = ['Beginner', 'Intermediate', 'Advanced'];
const durations = ['30–45 min', '45–60 min', 'Above 60 min'];

const BlogFilterModal = ({visible, onClose}) => {
  const {theme} = useTheme();
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedDurations, setSelectedDurations] = useState([]);

  const toggleSelect = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const clearAll = () => {
    setSelectedLevels([]);
    setSelectedDurations([]);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.modal, {backgroundColor: theme.cardBackground}]}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Icon name="close" size={22} color={theme.text} />
          </TouchableOpacity>

          <ScrollView contentContainerStyle={{padding: 20}}>
            <Text style={[styles.heading, {color: theme.text}]}>Level</Text>
            {levels.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.optionRow}
                onPress={() =>
                  toggleSelect(item, selectedLevels, setSelectedLevels)
                }>
                <Text style={[styles.optionText, {color: theme.text}]}>
                  {item}
                </Text>
                <View style={styles.checkbox}>
                  {selectedLevels.includes(item) && (
                    <View style={styles.checked} />
                  )}
                </View>
              </TouchableOpacity>
            ))}

            <View style={styles.divider} />

            <Text style={[styles.heading, {color: theme.text}]}>Duration</Text>
            {durations.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.optionRow}
                onPress={() =>
                  toggleSelect(item, selectedDurations, setSelectedDurations)
                }>
                <Text style={[styles.optionText, {color: theme.text}]}>
                  {item}
                </Text>
                <View style={styles.checkbox}>
                  {selectedDurations.includes(item) && (
                    <View style={styles.checked} />
                  )}
                </View>
              </TouchableOpacity>
            ))}

            <View style={styles.actionsRow}>
              <TouchableOpacity onPress={clearAll}>
                <Text style={styles.clearText}>Clear all</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.applyButton} onPress={onClose}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default BlogFilterModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modal: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    maxHeight: '80%',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 16,
    zIndex: 1,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  optionText: {
    fontSize: 14,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#999',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    width: 12,
    height: 12,
    backgroundColor: '#F0597A',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems: 'center',
  },
  clearText: {
    color: '#F0597A',
    fontWeight: '600',
    fontSize: 14,
  },
  applyButton: {
    backgroundColor: '#F0597A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  applyText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});
