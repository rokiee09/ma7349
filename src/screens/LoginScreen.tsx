import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.root}>
      <LinearGradient colors={["#ff2d55", "#ff5a7d"]} style={styles.header}>
        <Text style={styles.title}>Login</Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={styles.formWrap}>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="ornek@eposta.com"
            placeholderTextColor="rgba(255,255,255,0.8)"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="••••••••"
            placeholderTextColor="rgba(255,255,255,0.8)"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
        </View>

        <View style={styles.linksRow}>
          <TouchableOpacity>
            <Text style={styles.link}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.segmented}>
          <TouchableOpacity style={[styles.segBtn]} onPress={() => navigation.navigate('Register' as never)}> 
            <Text style={[styles.segText]}>SIGNUP</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.segBtn, styles.segActive]} onPress={() => navigation.navigate('Welcome' as never)}>
            <Text style={[styles.segText, styles.segTextActive]}>LOGIN</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.orText}>or login with</Text>

        <View style={styles.socialRow}>
          {['google', 'facebook', 'twitter'].map((k) => (
            <TouchableOpacity key={k} style={styles.social} />
          ))}
        </View>

        <Text style={styles.cta}>Don’t have an account? <Text style={styles.ctaStrong}>SIGN UP</Text></Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  header: { height: 280, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 80, marginLeft: 20 },
  formWrap: { marginTop: -80, marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16, gap: 12, elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, shadowOffset: { width: 0, height: 6 } },
  field: { gap: 8 },
  label: { color: '#0f172a', fontWeight: '600' },
  input: { height: 48, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc', color: '#0f172a' },
  linksRow: { alignItems: 'flex-end' },
  link: { color: '#ff2d55', fontSize: 12, fontWeight: '600' },
  segmented: { flexDirection: 'row', backgroundColor: '#f1f5f9', padding: 6, borderRadius: 18, gap: 6 },
  segBtn: { flex: 1, height: 40, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  segActive: { backgroundColor: '#0f172a' },
  segText: { fontWeight: '700', color: '#0f172a' },
  segTextActive: { color: '#ffffff' },
  orText: { textAlign: 'center', color: '#475569', fontSize: 12 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  social: { width: 44, height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#fff' },
  cta: { textAlign: 'center', fontSize: 12, color: '#475569' },
  ctaStrong: { color: '#ff2d55', fontWeight: '700' },
});


