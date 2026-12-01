import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../styles/theme';

const items = [
  ['home', 'home-outline'], ['compass', 'compass-outline'], ['add', 'add-circle'], 
  ['play', 'play-circle-outline'], ['chat', 'chatbubble-ellipses-outline'], ['person', 'person-outline'],
];
export default function BottomBar({ active = 'home', onChange }) {
  return <View style={styles.bar}>
    {items.map(([key, icon]) => (
      <TouchableOpacity key={key} onPress={() => onChange && onChange(key)} style={styles.item}>
        <Ionicons name={key === active ? (key === 'add' ? 'add-circle' : icon.replace('-outline', '')) : icon} size={key === 'add' ? 30 : 23} color={key === active ? C.gold : C.gray} />
      </TouchableOpacity>
    ))}
  </View>;
}
const styles = StyleSheet.create({
  bar: { height: 62, flexDirection: 'row', backgroundColor: '#101010', borderTopWidth: 1, borderTopColor: C.border, justifyContent: 'space-around', alignItems: 'center' },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
});
