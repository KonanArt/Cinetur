// src/screens/checkout/PaymentScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { paymentsAPI, ticketsAPI } from '../../services/api';
import { localDB } from '../../services/localDB';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';

const METHODS = [
  { id: 'PIX', label: 'PIX', icon: 'flash', desc: 'Aprovação instantânea' },
  { id: 'CREDIT_CARD', label: 'Cartão de Crédito', icon: 'card', desc: 'Parcelamento disponível' },
  { id: 'DEBIT_CARD', label: 'Cartão de Débito', icon: 'card-outline', desc: 'Débito em conta' },
  { id: 'CASH', label: 'Dinheiro', icon: 'cash', desc: 'Pague no caixa' },
];

export default function PaymentScreen({ route, navigation }: any) {
  const { ticketId, totalAmount } = route.params;
  const [selectedMethod, setSelectedMethod] = useState('PIX');
  const [processing, setProcessing] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    try {
      const { data } = await paymentsAPI.process(ticketId, selectedMethod);

      if (data.payment.status === 'APPROVED') {
        // Save ticket locally for offline access
        const { data: ticket } = await ticketsAPI.getOne(ticketId);
        await localDB.saveTicket(ticket);

        Alert.alert(
          '✅ Pagamento Aprovado!',
          'Seu ingresso foi confirmado com sucesso!',
          [{ text: 'Ver comprovante', onPress: () => navigation.replace('TicketDetail', { ticketId }) }]
        );
      } else {
        Alert.alert('❌ Pagamento Recusado', 'Tente outro método de pagamento.');
      }
    } catch (err: any) {
      Alert.alert('Erro', err.response?.data?.message || 'Erro no pagamento');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total a pagar</Text>
        <Text style={styles.summaryAmount}>R$ {totalAmount.toFixed(2)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Escolha o método de pagamento</Text>

      {METHODS.map((method) => {
        const isSelected = selectedMethod === method.id;
        return (
          <TouchableOpacity
            key={method.id}
            style={[styles.methodCard, isSelected && styles.methodCardActive]}
            onPress={() => setSelectedMethod(method.id)}
          >
            <View style={[styles.methodIcon, isSelected && styles.methodIconActive]}>
              <Ionicons name={method.icon as any} size={24} color={isSelected ? '#fff' : colors.textSecondary} />
            </View>
            <View style={styles.methodInfo}>
              <Text style={[styles.methodLabel, isSelected && styles.methodLabelActive]}>{method.label}</Text>
              <Text style={styles.methodDesc}>{method.desc}</Text>
            </View>
            {isSelected && <Ionicons name="checkmark-circle" size={24} color={colors.primary} />}
          </TouchableOpacity>
        );
      })}

      {selectedMethod === 'PIX' && (
        <View style={styles.pixBox}>
          <Ionicons name="qr-code" size={80} color={colors.text} />
          <Text style={styles.pixHint}>QR Code simulado — clique em Pagar para confirmar</Text>
        </View>
      )}

      <TouchableOpacity style={styles.payBtn} onPress={handlePay} disabled={processing}>
        {processing
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.payBtnText}>💳  Confirmar pagamento  •  R$ {totalAmount.toFixed(2)}</Text>}
      </TouchableOpacity>

      <Text style={styles.secureText}>🔒 Pagamento seguro e criptografado</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  summaryCard: {
    backgroundColor: colors.card, borderRadius: borderRadius.lg,
    padding: spacing.lg, alignItems: 'center', marginBottom: spacing.xl,
    borderWidth: 1, borderColor: colors.border,
  },
  summaryLabel: { color: colors.textSecondary, fontSize: fontSize.md },
  summaryAmount: { color: colors.primary, fontSize: 40, fontWeight: '900', marginTop: 4 },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  methodCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.card, borderRadius: borderRadius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 2, borderColor: 'transparent',
  },
  methodCardActive: { borderColor: colors.primary },
  methodIcon: {
    width: 48, height: 48, borderRadius: borderRadius.md,
    backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center',
  },
  methodIconActive: { backgroundColor: colors.primary },
  methodInfo: { flex: 1 },
  methodLabel: { fontSize: fontSize.md, fontWeight: '700', color: colors.text },
  methodLabelActive: { color: colors.primary },
  methodDesc: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  pixBox: {
    alignItems: 'center', padding: spacing.xl,
    backgroundColor: colors.surface, borderRadius: borderRadius.lg,
    marginVertical: spacing.md, borderWidth: 1, borderColor: colors.border,
  },
  pixHint: { color: colors.textSecondary, fontSize: fontSize.sm, textAlign: 'center', marginTop: spacing.md },
  payBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    padding: spacing.md + 2, alignItems: 'center', marginTop: spacing.lg,
  },
  payBtnText: { color: '#fff', fontSize: fontSize.lg, fontWeight: '800' },
  secureText: { color: colors.textMuted, fontSize: fontSize.sm, textAlign: 'center', marginTop: spacing.md },
});
