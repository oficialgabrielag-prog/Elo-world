import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../supabase';
import { C } from '../styles/theme';

export default function LoginScreen() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email.trim() || !password) return Alert.alert('ELO', 'Preenche o email e a palavra-passe.');
    setLoading(true);
    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { full_name: name.trim() } } });
        if (error) throw error;
        if (!data.session) {
          Alert.alert('Confirmação necessária', 'A conta foi criada. Se a confirmação de email estiver activa, confirma o email para entrar.');
          setMode('login');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (e) {
      Alert.alert('Não foi possível continuar', e.message || 'Tenta novamente.');
    } finally { setLoading(false); }
  };

  return <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <View style={s.brand}><Text style={s.logo}>ELO</Text><Text style={s.tag}>Pessoas. Ideias. Conexões.</Text></View>
    <View style={s.panel}>
      <Text style={s.title}>{mode === 'login' ? 'Bem-vindo de volta' : 'Criar conta'}</Text>
      {mode === 'register' && <TextInput value={name} onChangeText={setName} placeholder="Nome completo" placeholderTextColor={C.gray} style={s.input} />}
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="Email" placeholderTextColor={C.gray} style={s.input} />
      <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="Palavra-passe" placeholderTextColor={C.gray} style={s.input} />
      <TouchableOpacity style={s.submit} onPress={submit} disabled={loading}>{loading ? <ActivityIndicator color={C.black} /> : <Text style={s.submitText}>{mode === 'login' ? 'ENTRAR' : 'CRIAR CONTA'}</Text>}</TouchableOpacity>
      <TouchableOpacity onPress={() => setMode(mode === 'login' ? 'register' : 'login')}><Text style={s.switch}>{mode === 'login' ? 'Ainda não tens conta? Criar conta' : 'Já tens conta? Entrar'}</Text></TouchableOpacity>
    </View>
  </KeyboardAvoidingView>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.background, justifyContent: 'center', padding: 22 },
  brand: { alignItems: 'center', marginBottom: 36 },
  logo: { color: C.gold, fontSize: 58, fontWeight: '900', letterSpacing: 9 },
  tag: { color: C.gray, marginTop: 5 },
  panel: { backgroundColor: C.card, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: C.border },
  title: { color: C.white, fontSize: 23, fontWeight: '800', marginBottom: 20 },
  input: { backgroundColor: C.card2, borderColor: C.border, borderWidth: 1, borderRadius: 12, color: C.white, padding: 15, marginBottom: 12 },
  submit: { backgroundColor: C.gold, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 6 },
  submitText: { color: C.black, fontWeight: '900', letterSpacing: 1 },
  switch: { color: C.goldLight, textAlign: 'center', marginTop: 20, fontWeight: '600' },
});
