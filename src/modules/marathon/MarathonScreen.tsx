import { View, Text, FlatList, StyleSheet } from "react-native";
import type { MarathonItem, Movie } from "../../api";
import FilmReel from "../../components/FilmReel";
import MarathonCard from "../../components/MarathonCard";
import { formatDuration, marathonSummary } from "../../utils";
import { colors, fonts, radius, TOP_SPACE } from "../../theme";

type Props = {
  marathon: MarathonItem[];
  onToggleWatched: (id: string) => void;
  onRemove: (movie: Movie) => void;
  onSelect: (id: string) => void;
};

export default function MarathonScreen({
  marathon,
  onToggleWatched,
  onRemove,
  onSelect,
}: Props) {
  const summary = marathonSummary(marathon);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Minha maratona</Text>

      <View style={styles.summary}>
        <Text style={styles.percent}>{summary.percent}% assistido</Text>
        <View style={styles.track}>
          <View style={[styles.bar, { width: `${summary.percent}%` }]} />
        </View>
        <View style={styles.times}>
          <Text style={styles.time}>
            Total:{" "}
            <Text style={styles.timeValue}>
              {formatDuration(summary.totalMinutes)}
            </Text>
          </Text>
          <Text style={styles.time}>
            Falta:{" "}
            <Text style={styles.timeValue}>
              {formatDuration(summary.remainingMinutes)}
            </Text>
          </Text>
        </View>
      </View>

      <FlatList
        data={marathon}
        keyExtractor={(item) => item.movie.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <MarathonCard
            item={item}
            onPress={() => onSelect(item.movie.id)}
            onToggleWatched={() => onToggleWatched(item.movie.id)}
            onRemove={() => onRemove(item.movie)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <FilmReel size={56} color={colors.border} />
            <Text style={styles.emptyText}>
              Sua maratona está vazia. Toque no + de um filme para adicionar.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: TOP_SPACE },
  heading: {
    marginHorizontal: 20,
    marginBottom: 14,
    fontFamily: fonts.extrabold,
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors.text,
  },
  summary: {
    marginHorizontal: 20,
    marginBottom: 18,
    padding: 18,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  percent: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary },
  track: {
    height: 10,
    marginTop: 8,
    marginBottom: 14,
    borderRadius: radius.pill,
    overflow: "hidden",
    backgroundColor: colors.surfaceSoft,
  },
  bar: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  times: { flexDirection: "row", justifyContent: "space-between" },
  time: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  timeValue: { fontFamily: fonts.bold, color: colors.text },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  empty: {
    alignItems: "center",
    gap: 16,
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    color: colors.textSecondary,
  },
});
