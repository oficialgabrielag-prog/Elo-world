import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../styles/theme';

export default function ReelsScreen() {
  return <View style={s.screen}><Text style={s.title}>ELO Reels</Text><Text style={s.message}>Os vídeos curtos vão aparecer aqui quando forem publicados.</Text></View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.black, justifyContent: 'center', alignItems: 'center', padding: 28 }, title: { color: C.gold, fontSize: 28, fontWeight: '900', marginBottom: 12 }, message: { color: C.gray, textAlign: 'center', lineHeight: 22 } });
