// src/screens/auth/ForgotPasswordScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authAPI } from '../../services/api';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [step, setStep] = useState<'email' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const handleForgot = async () => {
    if (!email.trim()) { Alert.alert('Atenção', 'Digite seu e-mail'); return; }
    setLoading(true);
    try {
      const { data } = await authAPI.forgotPassword(email.trim());
      setResetToken(data.resetToken);
      Alert.alert(
        'Token gerado!',
        `Token: ${data.resetToken}\n\n(Em produção, este token seria enviado por e-mail)`,
        [{ text: 'OK', onPress: () => setStep('reset') }]
      );
    } catch (err: any) {
      Alert.alert('Erro', err.response?.data?.message || 'E-mail não encontrado');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!token.trim() || !newPassword.trim()) { Alert.alert('Atenção', 'Preencha todos os campos'); return; }
    if (newPassword.length < 6) { Alert.alert('Atenção', 'Senha deve ter pelo menos 6 caracteres'); return; }
    setLoading(true);
    try {
      await authAPI.resetPassword(token.trim(), newPassword);
      Alert.alert('Sucesso!', 'Senha redefinida com sucesso', [
        { text: 'Fazer login', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (err: any) {
      Alert.alert('Erro', err.response?.data?.message || 'Token inválido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.iconBox}>
        <Ionicons name="lock-closed" size={40} color={colors.primary} />
      </View>

      {step === 'email' ? (
        <>
          <Text style={styles.title}>Recuperar senha</Text>
          <Text style={styles.subtitle}>Digite seu e-mail para receber o token de recuperação</Text>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input} placeholder="seu@email.com"
            placeholderTextColor={colors.textMuted} value={email}
            onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"
          />
          <TouchableOpacity style={styles.btn} onPress={handleForgot} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Enviar token</Text>}
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.title}>Nova senha</Text>
          <Text style={styles.subtitle}>Cole o token recebido e defina sua nova senha</Text>

          {resetToken ? (
            <View style={styles.tokenBox}>
              <Text style={styles.tokenLabel}>Token gerado (copie):</Text>
              <Text style={styles.tokenText}>{resetToken}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Token</Text>
          <TextInput
            style={styles.input} placeholder="Cole o token aqui"
            placeholderTextColor={colors.textMuted} value={token} onChangeText={setToken}
          />
          <Text style={styles.label}>Nova senha</Text>
          <TextInput
            style={styles.input} placeholder="Mínimo 6 caracteres"
            placeholderTextColor={colors.textMuted} value={newPassword}
            onChangeText={setNewPassword} secureTextEntry
          />
          <TouchableOpacity style={styles.btn} onPress={handleReset} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Redefinir senha</Text>}
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backText}>← Voltar para o login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: spacing.xl },
  iconBox: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: colors.surface, justifyContent: 'center',
    alignItems: 'center', alignSelf: 'center', marginBottom: spacing.lg,
    borderWidth: 2, borderColor: colors.border,
  },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.text, textAlign: 'center' },
  subtitle: { fontSize: fontSize.sm, color: colors.textSecondary, textAlign: 'center', marginTop: 4, marginBottom: spacing.xl },
  label: { fontSize: fontSize.sm, color: colors.textSecondary, fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: colors.surface, borderRadius: borderRadius.md,
    padding: spacing.md, color: colors.text, fontSize: fontSize.md,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md,
  },
  btn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    padding: spacing.md, alignItems: 'center', marginTop: spacing.sm,
  },
  btnText: { color: '#fff', fontSize: fontSize.lg, fontWeight: '700' },
  backBtn: { alignItems: 'center', marginTop: spacing.xl },
  backText: { color: colors.textSecondary, fontSize: fontSize.md },
  tokenBox: {
    backgroundColor: colors.card, borderRadius: borderRadius.md,
    padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.accent,
  },
  tokenLabel: { fontSize: fontSize.xs, color: colors.accent, fontWeight: '600', marginBottom: 4 },
  tokenText: { fontSize: fontSize.sm, color: colors.text, fontFamily: 'monospace' },
});
