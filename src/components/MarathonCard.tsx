import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import type { MarathonItem } from "../api";
import { formatDuration } from "../utils";
import { colors, fonts, radius } from "../theme";

type Props = {
  item: MarathonItem;
  onPress: () => void;
  onToggleWatched: () => void;
  onRemove: () => void;
};

export default function MarathonCard({
  item,
  onPress,
  onToggleWatched,
  onRemove,
}: Props) {
  const { movie, watched } = item;

  return (
    <View style={styles.card}>
      <Pressable style={styles.open} onPress={onPress}>
        <Image source={movie.poster} style={styles.poster} />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>
          <Text style={styles.meta}>
            {movie.year} · {formatDuration(movie.runningTime)}
          </Text>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          style={[styles.watch, watched && styles.watched]}
          onPress={onToggleWatched}
        >
          <Text style={[styles.watchText, watched && styles.watchedText]}>
            {watched ? "✓ Assistido" : "Assistir"}
          </Text>
        </Pressable>
        <Pressable style={styles.remove} onPress={onRemove}>
          <Text style={styles.removeText}>Remover</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
    padding: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  open: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  poster: {
    width: 56,
    height: 84,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSoft,
  },
  info: { flex: 1, gap: 2 },
  title: {
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.text,
  },
  meta: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  actions: { alignItems: "stretch", gap: 4 },
  watch: {
    alignItems: "center",
    minWidth: 108,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
  },
  watched: { borderColor: colors.success, backgroundColor: colors.success },
  watchText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  watchedText: { fontFamily: fonts.bold, color: colors.onSuccess },
  remove: { alignItems: "center", paddingVertical: 8 },
  removeText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textMuted,
  },
});
