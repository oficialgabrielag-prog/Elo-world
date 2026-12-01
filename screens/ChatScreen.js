import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../supabase';
import { C } from '../styles/theme';

export default function ChatScreen({ session }) {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: true }).limit(100);
    if (!error) setMessages(data || []);
  };
  useEffect(() => { load(); }, []);

  const send = async () => {
    if (!value.trim()) return;
    setLoading(true);
    const { error } = await supabase.from('messages').insert({ sender_id: session.user.id, content: value.trim() });
    setLoading(false);
    if (error) Alert.alert('Erro ao enviar', error.message);
    else { setValue(''); load(); }
  };

  return <View style={s.screen}>
    <Text style={s.title}>Conversas</Text>
    <Text style={s.note}>Esta versão inicial mostra mensagens da tabela messages. Para conversas privadas individuais, é necessária uma tabela de conversas e destinatários com políticas RLS.</Text>
    <FlatList style={{ flex: 1 }} data={messages} keyExtractor={(m) => String(m.id)} renderItem={({ item }) => <View style={[s.bubble, item.sender_id === session?.user?.id && s.mine]}><Text style={s.msg}>{item.content}</Text></View>} />
    <View style={s.composer}><TextInput value={value} onChangeText={setValue} placeholder="Escreve uma mensagem..." placeholderTextColor={C.gray} style={s.input} /><TouchableOpacity onPress={send} disabled={loading}><Text style={s.send}>Enviar</Text></TouchableOpacity></View>
  </View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.background, padding: 15 }, title: { color: C.white, fontSize: 24, fontWeight: '900', marginBottom: 12 }, note: { color: C.gray, fontSize: 11, lineHeight: 17, marginBottom: 12 }, bubble: { alignSelf: 'flex-start', backgroundColor: C.card, borderRadius: 13, padding: 11, marginVertical: 4, maxWidth: '85%' }, mine: { alignSelf: 'flex-end', backgroundColor: '#3A2F18' }, msg: { color: C.white }, composer: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 10 }, input: { flex: 1, color: C.white, backgroundColor: C.card, borderRadius: 12, paddingHorizontal: 13, minHeight: 45 }, send: { color: C.gold, fontWeight: '800' } });
