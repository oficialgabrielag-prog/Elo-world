import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../styles/theme';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  return <View style={s.screen}>
    <Text style={s.title}>Explorar</Text>
    <View style={s.search}><Ionicons name="search" size={20} color={C.gray} /><TextInput value={query} onChangeText={setQuery} placeholder="Pesquisar pessoas e publicações" placeholderTextColor={C.gray} style={s.input} /></View>
    <Text style={s.hint}>Descobre pessoas, ideias e comunidades no ELO.</Text>
  </View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.background, padding: 18 }, title: { color: C.white, fontSize: 25, fontWeight: '900', marginBottom: 20 }, search: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.card, borderRadius: 13, paddingHorizontal: 13, borderWidth: 1, borderColor: C.border }, input: { flex: 1, color: C.white, minHeight: 48 }, hint: { color: C.gray, marginTop: 22, lineHeight: 22 } });
