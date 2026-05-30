// src/screens/movies/MoviesListScreen.tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, Image, ActivityIndicator, RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { moviesAPI } from '../../services/api';
import { Movie } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';

const RATINGS: Record<string, string> = {
  LIVRE: '🟢', '10': '🔵', '12': '🟡', '14': '🟠', '16': '🔴', '18': '⛔',
};

function MovieCard({ movie, onPress }: { movie: Movie; onPress: () => void }) {
  const hours = Math.floor(movie.duration / 60);
  const mins = movie.duration % 60;
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {movie.posterUrl ? (
        <Image source={{ uri: movie.posterUrl }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={[styles.poster, styles.posterPlaceholder]}>
          <Ionicons name="film-outline" size={40} color={colors.textMuted} />
        </View>
      )}
      <View style={styles.cardInfo}>
        <Text style={styles.movieTitle} numberOfLines={2}>{movie.title}</Text>
        <Text style={styles.genre}>{movie.genre}</Text>
        <View style={styles.row}>
          <Text style={styles.badge}>{RATINGS[movie.rating] || '🟢'} {movie.rating === 'LIVRE' ? 'Livre' : `${movie.rating} anos`}</Text>
          <Text style={styles.duration}>⏱ {hours}h{mins}min</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn} onPress={onPress}>
          <Text style={styles.buyBtnText}>Comprar ingresso</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export default function MoviesListScreen({ navigation }: any) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  const fetchMovies = useCallback(async (q?: string) => {
    try {
      const { data } = await moviesAPI.getAll(q);
      setMovies(data);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { fetchMovies(); }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchMovies(search || undefined), 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 Cinetur</Text>
        <Text style={styles.headerSubtitle}>Em cartaz agora</Text>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar filme..."
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 60 }} />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchMovies(); }} tintColor={colors.primary} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="film-outline" size={64} color={colors.textMuted} />
              <Text style={styles.emptyText}>Nenhum filme encontrado</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.xl + 16, paddingBottom: spacing.md },
  headerTitle: { fontSize: 28, fontWeight: '900', color: colors.text, letterSpacing: 2 },
  headerSubtitle: { fontSize: fontSize.md, color: colors.textSecondary, marginTop: 2 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface, marginHorizontal: spacing.lg,
    borderRadius: borderRadius.md, paddingHorizontal: spacing.md,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md,
  },
  searchIcon: { marginRight: spacing.sm },
  searchInput: { flex: 1, color: colors.text, fontSize: fontSize.md, paddingVertical: spacing.sm },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  card: {
    flexDirection: 'row', backgroundColor: colors.card,
    borderRadius: borderRadius.lg, marginBottom: spacing.md,
    overflow: 'hidden', borderWidth: 1, borderColor: colors.border,
  },
  poster: { width: 110, height: 160 },
  posterPlaceholder: { backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
  cardInfo: { flex: 1, padding: spacing.md, justifyContent: 'space-between' },
  movieTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text },
  genre: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs },
  badge: { fontSize: fontSize.xs, color: colors.textSecondary },
  duration: { fontSize: fontSize.xs, color: colors.textSecondary },
  buyBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.sm,
    paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.md,
    alignItems: 'center', marginTop: spacing.sm,
  },
  buyBtnText: { color: '#fff', fontWeight: '700', fontSize: fontSize.sm },
  empty: { alignItems: 'center', marginTop: 80, gap: spacing.md },
  emptyText: { color: colors.textMuted, fontSize: fontSize.lg },
});
