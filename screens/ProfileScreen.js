import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../supabase';
import Avatar from '../components/Avatar';
import { C } from '../styles/theme';

export default function ProfileScreen({ session, user, onSignOut }) {
  const [profile, setProfile] = useState(user || {});
  useEffect(() => {
    if (!session?.user?.id) return;
    supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle().then(({ data }) => { if (data) setProfile(data); });
  }, [session?.user?.id]);
  return <View style={s.screen}>
    <View style={s.profile}><Avatar uri={profile.avatar_url} name={profile.full_name || profile.username} size={94} /><Text style={s.name}>{profile.full_name || profile.username || 'Utilizador ELO'}</Text><Text style={s.email}>{session?.user?.email}</Text></View>
    <View style={s.stats}><View><Text style={s.number}>—</Text><Text style={s.label}>Publicações</Text></View><View><Text style={s.number}>—</Text><Text style={s.label}>Seguidores</Text></View><View><Text style={s.number}>—</Text><Text style={s.label}>A seguir</Text></View></View>
    <TouchableOpacity style={s.edit} onPress={() => Alert.alert('Perfil', 'A edição de perfil será ligada na próxima etapa.')}><Text style={s.editText}>Editar perfil</Text></TouchableOpacity>
    <TouchableOpacity style={s.logout} onPress={onSignOut}><Text style={s.logoutText}>Terminar sessão</Text></TouchableOpacity>
  </View>;
}
const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: C.background, padding: 20 }, profile: { alignItems: 'center', paddingVertical: 30 }, name: { color: C.white, fontSize: 22, fontWeight: '900', marginTop: 15 }, email: { color: C.gray, marginTop: 5 }, stats: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 20, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border }, number: { color: C.gold, textAlign: 'center', fontSize: 20, fontWeight: '900' }, label: { color: C.gray, fontSize: 11, marginTop: 4 }, edit: { backgroundColor: C.gold, padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 25 }, editText: { color: C.black, fontWeight: '900' }, logout: { borderWidth: 1, borderColor: C.red, padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 }, logoutText: { color: C.red, fontWeight: '800' } });
