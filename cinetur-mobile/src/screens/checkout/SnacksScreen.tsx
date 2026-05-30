// src/screens/checkout/SnacksScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Image, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { snacksAPI, ticketsAPI } from '../../services/api';
import { Snack } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';

interface CartItem { snack: Snack; quantity: number; }

const CATEGORIES = ['TODOS', 'COMBO', 'FOOD', 'DRINK'];
const CATEGORY_LABELS: Record<string, string> = { TODOS: 'Todos', COMBO: 'Combos', FOOD: 'Comidas', DRINK: 'Bebidas' };

export default function SnacksScreen({ route, navigation }: any) {
  const { sessionId, sessionInfo, selectedSeats } = route.params;
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('TODOS');
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    snacksAPI.getAll().then(({ data }) => setSnacks(data)).finally(() => setLoading(false));
  }, []);

  const filtered = activeCategory === 'TODOS' ? snacks : snacks.filter((s) => s.category === activeCategory);

  const getQty = (id: string) => cart.find((c) => c.snack.id === id)?.quantity || 0;

  const updateCart = (snack: Snack, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.snack.id === snack.id);
      if (!existing) return delta > 0 ? [...prev, { snack, quantity: 1 }] : prev;
      const newQty = existing.quantity + delta;
      if (newQty <= 0) return prev.filter((c) => c.snack.id !== snack.id);
      return prev.map((c) => c.snack.id === snack.id ? { ...c, quantity: newQty } : c);
    });
  };

  const snackTotal = cart.reduce((sum, c) => sum + c.snack.price * c.quantity, 0);
  const seatsTotal = selectedSeats.length * sessionInfo.price;
  const total = seatsTotal + snackTotal;

  const handleBuy = async () => {
    setBuying(true);
    try {
      const { data: ticket } = await ticketsAPI.buy({
        sessionId,
        seatIds: selectedSeats,
        snacks: cart.map((c) => ({ snackId: c.snack.id, quantity: c.quantity })),
      });
      navigation.navigate('Payment', { ticketId: ticket.id, totalAmount: ticket.totalAmount });
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Erro ao criar ingresso';
      alert(msg);
    } finally {
      setBuying(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Category filter */}
      <View style={styles.categories}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, activeCategory === cat && styles.catBtnActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>
              {CATEGORY_LABELS[cat]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          renderItem={({ item }) => {
            const qty = getQty(item.id);
            return (
              <View style={styles.snackCard}>
                <View style={styles.snackImageBox}>
                  {item.imageUrl
                    ? <Image source={{ uri: item.imageUrl }} style={styles.snackImage} />
                    : <Ionicons name="fast-food" size={32} color={colors.textMuted} />}
                </View>
                <Text style={styles.snackName} numberOfLines={2}>{item.name}</Text>
                {item.description && <Text style={styles.snackDesc} numberOfLines={1}>{item.description}</Text>}
                <Text style={styles.snackPrice}>R$ {item.price.toFixed(2)}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCart(item, -1)}>
                    <Ionicons name="remove" size={16} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{qty}</Text>
                  <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: colors.primary }]} onPress={() => updateCart(item, 1)}>
                    <Ionicons name="add" size={16} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerBreakdown}>{selectedSeats.length}x assento + lanches</Text>
          <Text style={styles.footerTotal}>Total: R$ {total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.continueBtn} onPress={handleBuy} disabled={buying}>
          {buying
            ? <ActivityIndicator color="#fff" size="small" />
            : <Text style={styles.continueBtnText}>Ir para pagamento →</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  categories: {
    flexDirection: 'row', padding: spacing.md, gap: spacing.sm,
    backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  catBtn: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.full, backgroundColor: colors.card },
  catBtnActive: { backgroundColor: colors.primary },
  catText: { fontSize: fontSize.sm, color: colors.textSecondary, fontWeight: '600' },
  catTextActive: { color: '#fff' },
  grid: { padding: spacing.md, paddingBottom: 120 },
  gridRow: { gap: spacing.sm },
  snackCard: {
    flex: 1, backgroundColor: colors.card, borderRadius: borderRadius.md,
    padding: spacing.md, marginBottom: spacing.sm, alignItems: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  snackImageBox: {
    width: 72, height: 72, borderRadius: borderRadius.md,
    backgroundColor: colors.surface, justifyContent: 'center',
    alignItems: 'center', marginBottom: spacing.sm, overflow: 'hidden',
  },
  snackImage: { width: '100%', height: '100%' },
  snackName: { fontSize: fontSize.sm, color: colors.text, fontWeight: '700', textAlign: 'center' },
  snackDesc: { fontSize: fontSize.xs, color: colors.textMuted, textAlign: 'center', marginTop: 2 },
  snackPrice: { color: colors.primary, fontWeight: '800', fontSize: fontSize.md, marginTop: spacing.xs },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
  qtyText: { color: colors.text, fontWeight: '700', fontSize: fontSize.md, minWidth: 20, textAlign: 'center' },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.surface, padding: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  footerBreakdown: { color: colors.textSecondary, fontSize: fontSize.xs },
  footerTotal: { color: colors.text, fontSize: fontSize.xl, fontWeight: '800' },
  continueBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
  },
  continueBtnText: { color: '#fff', fontWeight: '700', fontSize: fontSize.sm },
});
