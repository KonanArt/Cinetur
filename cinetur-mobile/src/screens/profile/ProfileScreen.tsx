// src/screens/profile/ProfileScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usersAPI } from '../../services/api';
import { useAuthStore } from '../../store/useAuthStore';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';
import { localDB } from '../../services/localDB';

export default function ProfileScreen() {
  const { user, logout, setAuth } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await usersAPI.updateMe({ name, phone });
      await setAuth({ ...user!, name: data.name, phone: data.phone }, (await import('expo-secure-store').then((m) => m.getItemAsync('cinetur_token'))) || '');
      setEditing(false);
      Alert.alert('Sucesso', 'Perfil atualizado!');
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar o perfil');
    }
    setSaving(false);
  };

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await localDB.clearAll();
          logout();
        },
      },
    ]);
  };

  const initials = user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Avatar */}
      <View style={styles.avatarBox}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
        {user?.role === 'ADMIN' && (
          <View style={styles.adminBadge}>
            <Text style={styles.adminText}>ADMIN</Text>
          </View>
        )}
      </View>

      {/* Edit form */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Dados pessoais</Text>
          <TouchableOpacity onPress={() => setEditing(!editing)}>
            <Ionicons name={editing ? 'close' : 'pencil'} size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={[styles.input, !editing && styles.inputDisabled]}
          value={name} onChangeText={setName}
          editable={editing} placeholderTextColor={colors.textMuted}
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={[styles.input, !editing && styles.inputDisabled]}
          value={phone} onChangeText={setPhone}
          editable={editing} keyboardType="phone-pad"
          placeholder="(11) 99999-9999" placeholderTextColor={colors.textMuted}
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={[styles.input, styles.inputDisabled]}
          value={user?.email} editable={false}
        />

        {editing && (
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>Salvar alterações</Text>}
          </TouchableOpacity>
        )}
      </View>

      {/* Info */}
      <View style={styles.section}>
        <View style={styles.infoRow}>
          <Ionicons name="shield-checkmark" size={18} color={colors.success} />
          <Text style={styles.infoText}>Conta verificada</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="phone-portrait" size={18} color={colors.accent} />
          <Text style={styles.infoText}>Ingressos salvos offline</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Cinetur v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 48 },
  avatarBox: {
    alignItems: 'center', paddingTop: spacing.xl + 16,
    paddingBottom: spacing.xl, backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  avatar: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: colors.primary, justifyContent: 'center',
    alignItems: 'center', marginBottom: spacing.md,
  },
  avatarText: { fontSize: 32, fontWeight: '900', color: '#fff' },
  userName: { fontSize: fontSize.xl, fontWeight: '800', color: colors.text },
  userEmail: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 4 },
  adminBadge: {
    backgroundColor: colors.accent, borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md, paddingVertical: 2, marginTop: spacing.sm,
  },
  adminText: { fontSize: fontSize.xs, fontWeight: '800', color: '#000' },
  section: {
    margin: spacing.md, backgroundColor: colors.card,
    borderRadius: borderRadius.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.border,
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text },
  label: { fontSize: fontSize.sm, color: colors.textSecondary, fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: colors.surface, borderRadius: borderRadius.md,
    padding: spacing.md, color: colors.text, fontSize: fontSize.md,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  inputDisabled: { opacity: 0.6 },
  saveBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    padding: spacing.md, alignItems: 'center', marginTop: spacing.sm,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: fontSize.md },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs },
  infoText: { color: colors.textSecondary, fontSize: fontSize.sm },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, margin: spacing.md, padding: spacing.md,
    backgroundColor: colors.card, borderRadius: borderRadius.md,
    borderWidth: 1, borderColor: colors.error,
  },
  logoutText: { color: colors.error, fontWeight: '700', fontSize: fontSize.md },
  version: { color: colors.textMuted, fontSize: fontSize.xs, textAlign: 'center', marginTop: spacing.sm },
});
