// src/screens/sessions/SeatSelectionScreen.tsx
import React, { useEffect, useState, useMemo } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { sessionsAPI } from '../../services/api';
import { Seat } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';

const SEAT_SIZE = 36;
const SEAT_GAP = 5;

function SeatButton({ seat, selected, onPress }: { seat: Seat; selected: boolean; onPress: () => void }) {
  const occupied = !seat.isAvailable;
  const isVip = seat.type === 'VIP';
  let bg = colors.seatAvailable;
  if (occupied) bg = colors.seatOccupied;
  else if (selected) bg = colors.seatSelected;
  else if (isVip) bg = colors.seatVip;

  return (
    <TouchableOpacity
      style={[styles.seat, { backgroundColor: bg, opacity: occupied ? 0.4 : 1 }]}
      onPress={onPress}
      disabled={occupied}
      activeOpacity={0.7}
    >
      <Text style={styles.seatLabel}>{seat.number}</Text>
    </TouchableOpacity>
  );
}

export default function SeatSelectionScreen({ route, navigation }: any) {
  const { sessionId, sessionInfo } = route.params;
  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    sessionsAPI.getSeats(sessionId)
      .then(({ data }) => setSeats(data))
      .finally(() => setLoading(false));
  }, [sessionId]);

  const rows = useMemo(() => {
    const map: Record<string, Seat[]> = {};
    seats.forEach((s) => {
      if (!map[s.row]) map[s.row] = [];
      map[s.row].push(s);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [seats]);

  const toggleSeat = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const total = selected.length * sessionInfo.price;

  const handleContinue = () => {
    if (selected.length === 0) { Alert.alert('Atenção', 'Selecione pelo menos 1 assento'); return; }
    navigation.navigate('Snacks', { sessionId, sessionInfo, selectedSeats: selected });
  };

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <View style={styles.container}>
      {/* Screen indicator */}
      <View style={styles.screenBox}>
        <View style={styles.screenLine} />
        <Text style={styles.screenLabel}>TELA</Text>
      </View>

      <ScrollView contentContainerStyle={styles.seatsArea} horizontal={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            {rows.map(([row, rowSeats]) => (
              <View key={row} style={styles.row}>
                <Text style={styles.rowLabel}>{row}</Text>
                {rowSeats.sort((a, b) => a.number - b.number).map((seat) => (
                  <SeatButton
                    key={seat.id}
                    seat={seat}
                    selected={selected.includes(seat.id)}
                    onPress={() => toggleSeat(seat.id)}
                  />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Legend */}
      <View style={styles.legend}>
        {[
          { color: colors.seatAvailable, label: 'Disponível' },
          { color: colors.seatVip, label: 'VIP' },
          { color: colors.seatSelected, label: 'Selecionado' },
          { color: colors.seatOccupied, label: 'Ocupado' },
        ].map(({ color, label }) => (
          <View key={label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: color }]} />
            <Text style={styles.legendText}>{label}</Text>
          </View>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerInfo}>{selected.length} assento(s) selecionado(s)</Text>
          <Text style={styles.footerTotal}>Total: R$ {total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>Continuar →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  screenBox: { alignItems: 'center', paddingVertical: spacing.lg, backgroundColor: colors.surface },
  screenLine: { width: '70%', height: 4, backgroundColor: colors.primary, borderRadius: 2, marginBottom: 6 },
  screenLabel: { fontSize: fontSize.xs, color: colors.textMuted, letterSpacing: 4 },
  seatsArea: { padding: spacing.md, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: SEAT_GAP },
  rowLabel: { width: 22, color: colors.textMuted, fontSize: fontSize.xs, textAlign: 'center', marginRight: SEAT_GAP },
  seat: {
    width: SEAT_SIZE, height: SEAT_SIZE, borderRadius: 6,
    justifyContent: 'center', alignItems: 'center', marginHorizontal: SEAT_GAP / 2,
  },
  seatLabel: { fontSize: 10, color: '#fff', fontWeight: '700' },
  legend: {
    flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap',
    gap: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.surface,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  legendDot: { width: 14, height: 14, borderRadius: 4 },
  legendText: { fontSize: fontSize.xs, color: colors.textSecondary },
  footer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.surface, padding: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  footerInfo: { color: colors.textSecondary, fontSize: fontSize.sm },
  footerTotal: { color: colors.text, fontSize: fontSize.xl, fontWeight: '800' },
  continueBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.lg,
  },
  continueBtnText: { color: '#fff', fontWeight: '700', fontSize: fontSize.md },
});
