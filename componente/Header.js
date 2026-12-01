import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../styles/theme';

export default function Header({ title = 'ELO', onSearch, onNotifications }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.logo}>{title}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onSearch} style={styles.button}><Ionicons name="search-outline" size={22} color={C.white} /></TouchableOpacity>
        <TouchableOpacity onPress={onNotifications} style={styles.button}><Ionicons name="notifications-outline" size={22} color={C.white} /></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { height: 58, paddingHorizontal: 18, backgroundColor: C.background, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: C.border },
  logo: { color: C.gold, fontSize: 25, fontWeight: '900', letterSpacing: 2 },
  actions: { flexDirection: 'row', gap: 12 },
  button: { width: 38, height: 38, borderRadius: 20, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' },
});
