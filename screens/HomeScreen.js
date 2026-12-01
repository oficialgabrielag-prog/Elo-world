import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../supabase';
import PostCard from '../components/PostCard';
import Avatar from '../components/Avatar';
import { C } from '../styles/theme';

export default function HomeScreen({ session, user }) {
  const [posts, setPosts] = useState([]);
  const [profile, setProfile] = useState(user || {});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const { data: p } = await supabase.from('profiles').select('*').eq('id', session?.user?.id).maybeSingle();
    if (p) setProfile(p);
    const { data, error } = await supabase.from('posts').select('*, profiles(id, username, full_name, avatar_url)').order('created_at', { ascending: false }).limit(40);
    if (!error) setPosts(data || []);
    setLoading(false);
    setRefreshing(false);
  }, [session?.user?.id]);

  useEffect(() => { load(); }, [load]);
  const like = async (post) => {
    const { data: existing } = await supabase.from('likes').select('id').eq('post_id', post.id).eq('user_id', session.user.id).maybeSingle();
    if (existing) await supabase.from('likes').delete().eq('id', existing.id);
    else await supabase.from('likes').insert({ post_id: post.id, user_id: session.user.id });
  };

  const header = <View>
    <View style={s.top}><Text style={s.heading}>O teu mundo, no ELO</Text><TouchableOpacity style={s.compose} onPress={() => {}}><Ionicons name="create-outline" color={C.gold} size={22} /></TouchableOpacity></View>
    <View style={s.stories}>
      <View style={s.story}><Avatar uri={profile.avatar_url} name={profile.full_name || 'Eu'} size={54} /><Text style={s.storyText}>A tua história</Text></View>
      <View style={s.story}><View style={s.addStory}><Ionicons name="add" size={25} color={C.black} /></View><Text style={s.storyText}>Adicionar</Text></View>
      <View style={s.story}><Avatar name="E" size={54} /><Text style={s.storyText}>Explorar</Text></View>
    </View>
    <View style={s.feedTitle}><Text style={s.feedText}>Feed de publicações</Text><Text style={s.latest}>MAIS RECENTES</Text></View>
  </View>;

  return <View style={s.screen}>
    {loading ? <ActivityIndicator color={C.gold} style={{ marginTop: 40 }} /> :
      <FlatList data={posts} keyExtractor={(item) => String(item.id)} ListHeaderComponent={header}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor={C.gold} />}
        renderItem={({ item }) => <PostCard post={item} onLike={() => like(item)} onComment={() => {}} onShare={() => {}} />}
        ListEmptyComponent={<Text style={s.empty}>Ainda não há publicações. Sê o primeiro a partilhar!</Text>} />}
  </View>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.background },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  heading: { color: C.white, fontSize: 19, fontWeight: '800' },
  compose: { backgroundColor: C.card, padding: 9, borderRadius: 12 },
  stories: { flexDirection: 'row', paddingHorizontal: 14, paddingBottom: 16, gap: 20, borderBottomWidth: 1, borderBottomColor: C.border },
  story: { alignItems: 'center', gap: 6 },
  storyText: { color: C.gray, fontSize: 11 },
  addStory: { width: 54, height: 54, borderRadius: 27, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' },
  feedTitle: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, alignItems: 'center' },
  feedText: { color: C.white, fontSize: 16, fontWeight: '800' },
  latest: { color: C.gold, fontSize: 9, letterSpacing: 1, fontWeight: '800' },
  empty: { color: C.gray, textAlign: 'center', padding: 30 },
});
