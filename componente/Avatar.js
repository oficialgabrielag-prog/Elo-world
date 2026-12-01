import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { C } from '../styles/theme';

export default function Avatar({ uri, name = 'U', size = 42, online = false }) {
  const initials = String(name || 'U').trim().slice(0, 1).toUpperCase();
  return (
    <View style={{ width: size, height: size }}>
      {uri ? (
        <Image source={{ uri }} style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]} />
      ) : (
        <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }]}>
          <Text style={{ color: C.gold, fontWeight: '800', fontSize: size * 0.38 }}>{initials}</Text>
        </View>
      )}
      {online && <View style={styles.online} />}
    </View>
  );
}
const styles = StyleSheet.create({
  image: { backgroundColor: C.card2 },
  fallback: { backgroundColor: '#292319', borderWidth: 1, borderColor: C.gold, alignItems: 'center', justifyContent: 'center' },
  online: { position: 'absolute', right: 0, bottom: 0, width: 11, height: 11, borderRadius: 6, backgroundColor: C.green, borderWidth: 2, borderColor: C.background },
});
