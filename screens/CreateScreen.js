import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase, BUCKET } from '../supabase';
import { C } from '../styles/theme';

export default function CreateScreen({ session, onDone }) {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState(null);
  const [busy, setBusy] = useState(false);

  const chooseMedia = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permissão necessária', 'Autoriza o acesso à galeria.');
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images', 'videos'], quality: 0.8 });
    if (!result.canceled) setMedia(result.assets[0]);
  };

  const publish = async () => {
    if (!content.trim() && !media) return Alert.alert('Publicação vazia', 'Escreve algo ou escolhe uma imagem/vídeo.');
    setBusy(true);
    try {
      let mediaUrl = null;
      let mediaType = null;
      if (media) {
        const response = await fetch(media.uri);
        const blob = await response.blob();
        const ext = media.fileName?.split('.').pop() || (media.type === 'video' ? 'mp4' : 'jpg');
        const path = `${session.user.id}/${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: media.mimeType || (media.type === 'video' ? 'video/mp4' : 'image/jpeg'), upsert: false });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
        mediaUrl = data.publicUrl;
        mediaType = media.type === 'video' ? 'video' : 'image';
      }
      const { error } = await supabase.from('posts').insert({ user_id: session.user.id, content: content.trim(), media_url: mediaUrl, media_type: mediaType });
      if (error) throw error;
      setContent(''); setMedia(null);
      Alert.alert('ELO', 'Publicação enviada!');
      if (onDone) onDone();
    } catch (e) { Alert.alert('Erro ao publicar', e.message); }
    finally { setBusy(false); }
  };

  return <View style={s.screen}>
    <Text style={s.title}>Criar publicação</Text>
    <TextInput multiline value={content} onChangeText={setContent} placeholder="O que estás a pensar?" placeholderTextColor={C.gray} style={s.editor} />
    {media && <Text style={s.selected}>Ficheiro seleccionado: {media.fileName || 'Multimédia'}</Text>}
    <TouchableOpacity style={s.secondary} onPress={chooseMedia}><Text style={s.secondaryText}>＋ Adicionar da galeria</Text></TouchableOpacity>
    <TouchableOpacity style={s.publish} onPress={publish} disabled={busy}>{busy ? <ActivityIndicator color={C.black} /> : <Text style={s.publishText}>PUBLICAR</Text>}</TouchableOpacity>
  </View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.background, padding: 18 }, title: { color: C.white, fontSize: 24, fontWeight: '900', marginBottom: 20 }, editor: { minHeight: 180, backgroundColor: C.card, borderRadius: 15, borderColor: C.border, borderWidth: 1, padding: 15, color: C.white, textAlignVertical: 'top' }, selected: { color: C.goldLight, marginTop: 12 }, secondary: { padding: 16, backgroundColor: C.card2, borderRadius: 12, marginTop: 15, alignItems: 'center' }, secondaryText: { color: C.gold, fontWeight: '700' }, publish: { backgroundColor: C.gold, borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 15 }, publishText: { color: C.black, fontWeight: '900', letterSpacing: 1 } });
