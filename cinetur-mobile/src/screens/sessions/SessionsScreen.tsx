// src/screens/sessions/SessionsScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { sessionsAPI } from '../../services/api';
import { Session } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';
import { format, addDays, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function SessionsScreen({ route, navigation }: any) {
  const { movieId } = route.params;
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  useEffect(() => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    setLoading(true);
    sessionsAPI.getAll(movieId, dateStr)
      .then(({ data }) => setSessions(data))
      .finally(() => setLoading(false));
  }, [selectedDate, movieId]);

  return (
    <View style={styles.container}>
      {/* Date selector */}
      <View style={styles.datesRow}>
        {dates.map((date) => {
          const isSelected = isSameDay(date, selectedDate);
          return (
            <TouchableOpacity
              key={date.toISOString()}
              style={[styles.dateBtn, isSelected && styles.dateBtnActive]}
              onPress={() => setSelectedDate(date)}
            >
              <Text style={[styles.dateDow, isSelected && styles.dateTextActive]}>
                {format(date, 'EEE', { locale: ptBR }).toUpperCase()}
              </Text>
              <Text style={[styles.dateDay, isSelected && styles.dateTextActive]}>
                {format(date, 'd')}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 60 }} />
      ) : (
        <FlatList
          data={sessions}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.sessionCard}
              onPress={() => navigation.navigate('SeatSelection', { sessionId: item.id, sessionInfo: item })}
              activeOpacity={0.8}
            >
              <View style={styles.timeBox}>
                <Text style={styles.time}>{format(new Date(item.dateTime), 'HH:mm')}</Text>
                <Text style={styles.lang}>{item.language}</Text>
              </View>
              <View style={styles.sessionInfo}>
                <Text style={styles.roomName}>{(item as any).room?.name}</Text>
                <Text style={styles.roomType}>{(item as any).room?.type}</Text>
              </View>
              <View style={styles.priceBox}>
                <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
                <Text style={styles.selectText}>Selecionar →</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Sem sessões nesta data</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  datesRow: {
    flexDirection: 'row', paddingHorizontal: spacing.md,
    paddingVertical: spacing.md, gap: spacing.xs,
    backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  dateBtn: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.sm,
    borderRadius: borderRadius.md, backgroundColor: colors.card,
  },
  dateBtnActive: { backgroundColor: colors.primary },
  dateDow: { fontSize: 10, color: colors.textMuted, fontWeight: '700' },
  dateDay: { fontSize: fontSize.lg, color: colors.text, fontWeight: '800' },
  dateTextActive: { color: '#fff' },
  list: { padding: spacing.md },
  sessionCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.card, borderRadius: borderRadius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  timeBox: { alignItems: 'center', marginRight: spacing.md, minWidth: 56 },
  time: { fontSize: fontSize.xl, fontWeight: '800', color: colors.text },
  lang: { fontSize: fontSize.xs, color: colors.textSecondary, marginTop: 2 },
  sessionInfo: { flex: 1 },
  roomName: { fontSize: fontSize.md, fontWeight: '700', color: colors.text },
  roomType: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  priceBox: { alignItems: 'flex-end' },
  price: { fontSize: fontSize.lg, fontWeight: '800', color: colors.primary },
  selectText: { fontSize: fontSize.xs, color: colors.textSecondary, marginTop: 4 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: colors.textMuted, fontSize: fontSize.lg },
});
