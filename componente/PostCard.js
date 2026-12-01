import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { C } from '../styles/theme';

export default function PostCard({ post, user, onLike, onComment, onShare }) {
  const author = post?.profiles || user || {};
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Avatar uri={author.avatar_url} name={author.full_name || author.username} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{author.full_name || author.username || 'Utilizador ELO'}</Text>
          <Text style={styles.time}>{post?.created_at ? new Date(post.created_at).toLocaleString() : 'Agora'}</Text>
        </View>
        <Ionicons name="ellipsis-horizontal" size={21} color={C.gray} />
      </View>
      {!!post?.content && <Text style={styles.content}>{post.content}</Text>}
      {!!post?.media_url && <Image source={{ uri: post.media_url }} style={styles.media} resizeMode="cover" />}
      <View style={styles.actions}>
        <TouchableOpacity onPress={onLike} style={styles.action}><Ionicons name="heart-outline" size={21} color={C.gold} /><Text style={styles.actionText}>Gosto</Text></TouchableOpacity>
        <TouchableOpacity onPress={onComment} style={styles.action}><Ionicons name="chatbubble-outline" size={20} color={C.white} /><Text style={styles.actionText}>Comentar</Text></TouchableOpacity>
        <TouchableOpacity onPress={onShare} style={styles.action}><Ionicons name="share-social-outline" size={20} color={C.white} /><Text style={styles.actionText}>Partilhar</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: C.card, marginHorizontal: 12, marginTop: 12, borderRadius: 16, padding: 13, borderWidth: 1, borderColor: C.border },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { color: C.white, fontWeight: '800', fontSize: 14 },
  time: { color: C.gray, fontSize: 11, marginTop: 3 },
  content: { color: C.white, fontSize: 14, lineHeight: 21, marginTop: 12 },
  media: { width: '100%', height: 250, borderRadius: 12, marginTop: 12, backgroundColor: C.card2 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 14, paddingTop: 11, borderTopWidth: 1, borderTopColor: C.border },
  action: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { color: C.gray, fontSize: 12, fontWeight: '600' },
});
