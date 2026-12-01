import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { C } from '../styles/theme';

export default function InputField({ icon, ...props }) {
  return <View style={styles.wrap}>
    {!!icon && <TextInput.IconPlaceholder />}
    <TextInput placeholderTextColor={C.gray} style={styles.input} {...props} />
  </View>;
}
const styles = StyleSheet.create({
  wrap: { backgroundColor: C.card2, borderRadius: 12, borderWidth: 1, borderColor: C.border, paddingHorizontal: 12 },
  input: { color: C.white, minHeight: 48, fontSize: 14 },
});
