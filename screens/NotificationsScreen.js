import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { supabase } from '../supabase';
import { C } from '../styles/theme';

export default function NotificationsScreen({ session }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    if (!session?.user?.id) return;
    supabase.from('notifications').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }).limit(50).then(({ data }) => setItems(data || []));
  }, [session?.user?.id]);
  return <View style={s.screen}><Text style={s.title}>Notificações</Text><FlatList data={items} keyExtractor={(item, i) => String(item.id || i)} renderItem={({ item }) => <View style={s.item}><Text style={s.text}>{item.content || item.message || 'Nova notificação'}</Text><Text style={s.date}>{item.created_at ? new Date(item.created_at).toLocaleString() : ''}</Text></View>} ListEmptyComponent={<Text style={s.empty}>Ainda não tens notificações.</Text>} /></View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.background, padding: 16 }, title: { color: C.white, fontSize: 24, fontWeight: '900', marginBottom: 18 }, item: { backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 9, borderWidth: 1, borderColor: C.border }, text: { color: C.white }, date: { color: C.gray, fontSize: 10, marginTop: 7 }, empty: { color: C.gray, textAlign: 'center', marginTop: 35 } });
