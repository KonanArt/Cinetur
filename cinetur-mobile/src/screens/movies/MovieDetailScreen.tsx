// src/screens/movies/MovieDetailScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { moviesAPI } from '../../services/api';
import { Movie } from '../../types';
import { colors, spacing, borderRadius, fontSize } from '../../utils/theme';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function MovieDetailScreen({ route, navigation }: any) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    moviesAPI.getOne(movieId)
      .then(({ data }) => { setMovie(data); navigation.setOptions({ title: data.title }); })
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1, backgroundColor: colors.background }} />;
  if (!movie) return null;

  const hours = Math.floor(movie.duration / 60);
  const mins = movie.duration % 60;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Poster */}
      {movie.posterUrl ? (
        <Image source={{ uri: movie.posterUrl }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={styles.posterPlaceholder}>
          <Ionicons name="film-outline" size={80} color={colors.textMuted} />
        </View>
      )}

      <View style={styles.body}>
        <Text style={styles.title}>{movie.title}</Text>

        {/* Meta */}
        <View style={styles.metaRow}>
          <View style={styles.metaChip}><Text style={styles.metaText}>⏱ {hours}h{mins}min</Text></View>
          <View style={styles.metaChip}><Text style={styles.metaText}>🎭 {movie.genre}</Text></View>
          <View style={styles.metaChip}><Text style={styles.metaText}>🔞 {movie.rating === 'LIVRE' ? 'Livre' : `${movie.rating} anos`}</Text></View>
        </View>

        {movie.director && <Text style={styles.director}>Direção: {movie.director}</Text>}
        {movie.cast && <Text style={styles.cast}>Elenco: {movie.cast}</Text>}

        <Text style={styles.sectionTitle}>Sinopse</Text>
        <Text style={styles.synopsis}>{movie.synopsis}</Text>

        {/* Sessions */}
        {(movie.sessions?.length ?? 0) > 0 && (
          <>
            <Text style={styles.sectionTitle}>Sessões disponíveis</Text>
            {movie.sessions!.map((session) => (
              <TouchableOpacity
                key={session.id}
                style={styles.sessionCard}
                onPress={() => navigation.navigate('SeatSelection', { sessionId: session.id, sessionInfo: session })}
              >
                <View>
                  <Text style={styles.sessionDate}>
                    {format(new Date(session.dateTime), "EEE, d MMM 'às' HH:mm", { locale: ptBR })}
                  </Text>
                  <Text style={styles.sessionRoom}>{(session as any).room?.name} • {session.language}</Text>
                </View>
                <View style={styles.sessionRight}>
                  <Text style={styles.sessionPrice}>R$ {session.price.toFixed(2)}</Text>
                  <Ionicons name="chevron-forward" size={18} color={colors.primary} />
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => navigation.navigate('Sessions', { movieId: movie.id, movieTitle: movie.title })}
        >
          <Text style={styles.ctaBtnText}>Ver todas as sessões</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 40 },
  poster: { width: '100%', height: 280 },
  posterPlaceholder: { height: 280, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
  body: { padding: spacing.lg },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  metaRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginBottom: spacing.md },
  metaChip: { backgroundColor: colors.surface, borderRadius: borderRadius.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderWidth: 1, borderColor: colors.border },
  metaText: { color: colors.textSecondary, fontSize: fontSize.sm },
  director: { color: colors.textSecondary, fontSize: fontSize.sm, marginBottom: 2 },
  cast: { color: colors.textSecondary, fontSize: fontSize.sm, marginBottom: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  synopsis: { color: colors.textSecondary, fontSize: fontSize.md, lineHeight: 24 },
  sessionCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.card, borderRadius: borderRadius.md,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  sessionDate: { color: colors.text, fontWeight: '600', fontSize: fontSize.md },
  sessionRoom: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: 2 },
  sessionRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  sessionPrice: { color: colors.primary, fontWeight: '700', fontSize: fontSize.md },
  ctaBtn: {
    backgroundColor: colors.primary, borderRadius: borderRadius.md,
    padding: spacing.md, alignItems: 'center', marginTop: spacing.md,
  },
  ctaBtnText: { color: '#fff', fontSize: fontSize.lg, fontWeight: '700' },
});
