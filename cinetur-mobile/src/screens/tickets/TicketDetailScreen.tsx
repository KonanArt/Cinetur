// src/screens/tickets/TicketDetailScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  ActivityIndicator, TouchableOpacity, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ticketsAPI } from '../../services/api';
import { localDB } from '../../services/localDB';
import { Ticket } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, highlight && { color: colors.primary, fontWeight: '800' }]}>{value}</Text>
    </View>
  );
}

export default function TicketDetailScreen({ route, navigation }: any) {
  const { ticketId } = route.params;
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await ticketsAPI.getOne(ticketId);
        setTicket(data);
        if (data.status === 'CONFIRMED') await localDB.saveTicket(data);
      } catch {
        // Try local
        const local = await localDB.getTicket(ticketId);
        if (local) setTicket(local);
      }
      setLoading(false);
    })();
  }, [ticketId]);

  const handleCancel = () => {
    Alert.alert(
      'Cancelar ingresso?',
      'Esta ação não pode ser desfeita.',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: async () => {
            try {
              await ticketsAPI.cancel(ticketId);
              Alert.alert('Cancelado', 'Ingresso cancelado com sucesso', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } catch (err: any) {
              Alert.alert('Erro', err.response?.data?.message || 'Erro ao cancelar');
            }
          },
        },
      ]
    );
  };

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1, backgroundColor: colors.background }} />;
  if (!ticket) return (
    <View style={styles.center}>
      <Text style={{ color: colors.textSecondary }}>Ingresso não encontrado</Text>
    </View>
  );

  const movie = ticket.session?.movie;
  const session = ticket.session;
  const isConfirmed = ticket.status === 'CONFIRMED';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Status banner */}
      <View style={[styles.banner, { backgroundColor: isConfirmed ? colors.success : ticket.status === 'CANCELLED' ? colors.error : colors.warning }]}>
        <Ionicons name={isConfirmed ? 'checkmark-circle' : ticket.status === 'CANCELLED' ? 'close-circle' : 'time'} size={20} color="#fff" />
        <Text style={styles.bannerText}>
          {isConfirmed ? 'Ingresso Confirmado' : ticket.status === 'CANCELLED' ? 'Ingresso Cancelado' : 'Aguardando pagamento'}
        </Text>
      </View>

      {/* QR Code */}
      {isConfirmed && ticket.qrCode && (
        <View style={styles.qrBox}>
          <Ionicons name="qr-code" size={120} color={colors.text} />
          <Text style={styles.qrCode}>{ticket.qrCode}</Text>
          <Text style={styles.qrHint}>Apresente este código na entrada</Text>
        </View>
      )}

      {/* Movie info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎬 Filme</Text>
        <Row label="Título" value={movie?.title || '—'} />
        <Row label="Gênero" value={movie?.genre || '—'} />
        <Row label="Classificação" value={movie?.rating === 'LIVRE' ? 'Livre' : `${movie?.rating} anos`} />
      </View>

      {/* Session info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📅 Sessão</Text>
        <Row label="Data/Hora" value={session?.dateTime ? format(new Date(session.dateTime), "d 'de' MMMM, HH:mm", { locale: ptBR }) : '—'} />
        <Row label="Sala" value={session?.room?.name || '—'} />
        <Row label="Idioma" value={session?.language === 'DUB' ? 'Dublado' : 'Legendado'} />
      </View>

      {/* Seats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💺 Assentos</Text>
        <View style={styles.seatsWrap}>
          {ticket.seats?.map(({ seat }) => (
            <View key={seat.id} style={styles.seatChip}>
              <Text style={styles.seatChipText}>{seat.row}{seat.number}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Snacks */}
      {ticket.snacks?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍿 Lanches</Text>
          {ticket.snacks.map(({ snack, quantity }) => (
            <Row key={snack.id} label={`${quantity}x ${snack.name}`} value={`R$ ${(snack.price * quantity).toFixed(2)}`} />
          ))}
        </View>
      )}

      {/* Payment */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💳 Pagamento</Text>
        {ticket.payment ? (
          <>
            <Row label="Método" value={ticket.payment.method} />
            <Row label="Status" value={ticket.payment.status} />
            {ticket.payment.transactionId && <Row label="ID Transação" value={ticket.payment.transactionId} />}
          </>
        ) : (
          <Text style={{ color: colors.textMuted, fontSize: fontSize.sm }}>Pagamento pendente</Text>
        )}
        <Row label="Total" value={`R$ ${ticket.totalAmount.toFixed(2)}`} highlight />
      </View>

      {/* Actions */}
      {ticket.status === 'PENDING' && (
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => navigation.navigate('Payment', { ticketId: ticket.id, totalAmount: ticket.totalAmount })}
        >
          <Text style={styles.payBtnText}>Realizar pagamento</Text>
        </TouchableOpacity>
      )}

      {isConfirmed && (
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelBtnText}>Cancelar ingresso</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.footer}>Ingresso emitido em {format(new Date(ticket.createdAt), "d/MM/yyyy 'às' HH:mm")}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 48 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  banner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, padding: spacing.md,
  },
  bannerText: { color: '#fff', fontWeight: '800', fontSize: fontSize.md },
  qrBox: {
    alignItems: 'center', backgroundColor: colors.surface,
    padding: spacing.xl, borderBottomWidth: 1, borderBottomColor: colors.border,
    borderStyle: 'dashed',
  },
  qrCode: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: spacing.sm, fontFamily: 'monospace' },
  qrHint: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: 4 },
  section: {
    margin: spacing.md, marginBottom: 0,
    backgroundColor: colors.card, borderRadius: borderRadius.lg,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
  },
  sectionTitle: { fontSize: fontSize.md, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderTopWidth: 1, borderTopColor: colors.border },
  rowLabel: { color: colors.textSecondary, fontSize: fontSize.sm },
  rowValue: { color: colors.text, fontSize: fontSize.sm, fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
  seatsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, paddingTop: spacing.xs },
  seatChip: { backgroundColor: colors.surface, borderRadius: borderRadius.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderWidth: 1, borderColor: colors.border },
  seatChipText: { color: colors.text, fontWeight: '700', fontSize: fontSize.sm },
  payBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    margin: spacing.md, padding: spacing.md, alignItems: 'center',
  },
  payBtnText: { color: '#fff', fontSize: fontSize.lg, fontWeight: '700' },
  cancelBtn: {
    borderWidth: 1, borderColor: colors.error, borderRadius: borderRadius.md,
    margin: spacing.md, marginTop: 0, padding: spacing.md, alignItems: 'center',
  },
  cancelBtnText: { color: colors.error, fontSize: fontSize.md, fontWeight: '600' },
  footer: { color: colors.textMuted, fontSize: fontSize.xs, textAlign: 'center', marginTop: spacing.md },
});
