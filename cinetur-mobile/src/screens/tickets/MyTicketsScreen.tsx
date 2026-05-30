// src/screens/tickets/MyTicketsScreen.tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ticketsAPI } from '../../services/api';
import { localDB } from '../../services/localDB';
import { Ticket } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: string }> = {
  CONFIRMED: { label: 'Confirmado', color: colors.success, icon: 'checkmark-circle' },
  PENDING: { label: 'Pendente', color: colors.warning, icon: 'time' },
  CANCELLED: { label: 'Cancelado', color: colors.error, icon: 'close-circle' },
};

function TicketCard({ ticket, onPress }: { ticket: Ticket; onPress: () => void }) {
  const status = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.PENDING;
  const movie = ticket.session?.movie;
  const session = ticket.session;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.cardLeft}>
        <View style={[styles.statusDot, { backgroundColor: status.color }]} />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.movieTitle} numberOfLines={1}>{movie?.title || 'Filme'}</Text>
        <Text style={styles.sessionDate}>
          {session?.dateTime
            ? format(new Date(session.dateTime), "d MMM, HH:mm", { locale: ptBR })
            : '—'}
        </Text>
        <Text style={styles.seats}>
          {ticket.seats?.length || 0} assento(s) • {session?.room?.name}
        </Text>
        <View style={styles.statusRow}>
          <Ionicons name={status.icon as any} size={14} color={status.color} />
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.price}>R$ {ticket.totalAmount.toFixed(2)}</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

export default function MyTicketsScreen({ navigation }: any) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [offline, setOffline] = useState(false);

  const loadTickets = useCallback(async () => {
    try {
      const { data } = await ticketsAPI.getMyTickets();
      setTickets(data);
      // Sync confirmed tickets to local DB
      for (const t of data) {
        if (t.status === 'CONFIRMED') await localDB.saveTicket(t);
      }
      setOffline(false);
    } catch {
      // Fallback to local DB
      const local = await localDB.getTickets();
      setTickets(local);
      setOffline(true);
    }
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { loadTickets(); }, []);

  const handleRefresh = () => { setRefreshing(true); loadTickets(); };

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meus Ingressos</Text>
        {offline && (
          <View style={styles.offlineBadge}>
            <Ionicons name="cloud-offline-outline" size={14} color={colors.warning} />
            <Text style={styles.offlineText}>Offline</Text>
          </View>
        )}
      </View>

      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TicketCard ticket={item} onPress={() => navigation.navigate('TicketDetail', { ticketId: item.id })} />
        )}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="ticket-outline" size={72} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>Nenhum ingresso ainda</Text>
            <Text style={styles.emptySubtitle}>Compre seu primeiro ingresso e aproveite!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingTop: spacing.xl + 16, paddingBottom: spacing.md,
  },
  headerTitle: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.text },
  offlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.card, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: borderRadius.full },
  offlineText: { color: colors.warning, fontSize: fontSize.xs, fontWeight: '600' },
  list: { padding: spacing.md, paddingBottom: spacing.xl },
  card: {
    flexDirection: 'row', backgroundColor: colors.card,
    borderRadius: borderRadius.lg, marginBottom: spacing.sm,
    overflow: 'hidden', borderWidth: 1, borderColor: colors.border,
  },
  cardLeft: { width: 8, backgroundColor: colors.border },
  cardBody: { flex: 1, padding: spacing.md },
  movieTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text },
  sessionDate: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  seats: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: 2 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  statusDot: { width: 8, height: '100%' },
  statusText: { fontSize: fontSize.xs, fontWeight: '700' },
  cardRight: { padding: spacing.md, alignItems: 'flex-end', justifyContent: 'space-between' },
  price: { color: colors.primary, fontWeight: '800', fontSize: fontSize.md },
  empty: { alignItems: 'center', marginTop: 80, gap: spacing.md },
  emptyTitle: { color: colors.textSecondary, fontSize: fontSize.xl, fontWeight: '700' },
  emptySubtitle: { color: colors.textMuted, fontSize: fontSize.md, textAlign: 'center' },
});
