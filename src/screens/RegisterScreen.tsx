import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <LinearGradient colors={["#ff2d55", "#ff5a7d"]} style={styles.header}>
        <Text style={styles.title}>Register</Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={styles.formWrap}>
        <View style={styles.field}>
          <Text style={styles.label}>Name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Ad Soyad" placeholderTextColor="#94a3b8" />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="ornek@eposta.com" placeholderTextColor="#94a3b8" autoCapitalize="none" keyboardType="email-address" />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput value={password} onChangeText={setPassword} style={styles.input} placeholder="••••••••" placeholderTextColor="#94a3b8" secureTextEntry />
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Welcome' as never)}>
          <Text style={styles.primaryText}>Kayıt Ol</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { height: 220, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 60, marginLeft: 20 },
  formWrap: { marginTop: -60, marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16, gap: 12, elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, shadowOffset: { width: 0, height: 6 } },
  field: { gap: 8 },
  label: { color: '#0f172a', fontWeight: '600' },
  input: { height: 48, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc', color: '#0f172a' },
  primaryBtn: { height: 48, backgroundColor: '#0f172a', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  primaryText: { color: '#fff', fontWeight: '700' }
});


