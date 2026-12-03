import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import MarathonScreen from "./src/modules/marathon/MarathonScreen";
import { useMarathonViewModel } from "./src/modules/marathon/useMarathonViewModel";
import MovieScreen from "./src/modules/movie/MovieScreen";
import MoviesScreen from "./src/modules/movies/MoviesScreen";
import { colors, fonts, radius } from "./src/theme";

export default function App() {
  const [tab, setTab] = useState<"movies" | "marathon">("movies");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { marathon, isInMarathon, toggleMarathon, toggleWatched } =
    useMarathonViewModel();

  const [fontsLoaded] = useFonts({
    "Poppins-Regular": require("./assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("./assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("./assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("./assets/fonts/Poppins-Bold.ttf"),
    "Poppins-ExtraBold": require("./assets/fonts/Poppins-ExtraBold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Phone width, also on a big screen (Expo Web). */}
      <View style={styles.phone}>
        {/* The tabs stay open behind the details, so the search is kept. */}
        <View style={[styles.screen, selectedId !== null && styles.hidden]}>
          <View style={[styles.screen, tab !== "movies" && styles.hidden]}>
            <MoviesScreen
              isInMarathon={isInMarathon}
              onToggleMarathon={toggleMarathon}
              onSelect={setSelectedId}
            />
          </View>

          {tab === "marathon" ? (
            <MarathonScreen
              marathon={marathon}
              onToggleWatched={toggleWatched}
              onRemove={toggleMarathon}
              onSelect={setSelectedId}
            />
          ) : null}

          <View style={styles.tabs}>
            <Pressable
              style={[styles.tab, tab === "movies" && styles.tabActive]}
              onPress={() => setTab("movies")}
            >
              <Text
                style={[
                  styles.tabText,
                  tab === "movies" && styles.tabTextActive,
                ]}
              >
                Filmes
              </Text>
            </Pressable>
            <Pressable
              style={[styles.tab, tab === "marathon" && styles.tabActive]}
              onPress={() => setTab("marathon")}
            >
              <Text
                style={[
                  styles.tabText,
                  tab === "marathon" && styles.tabTextActive,
                ]}
              >
                Maratona ({marathon.length})
              </Text>
            </Pressable>
          </View>
        </View>

        {selectedId !== null ? (
          <MovieScreen
            id={selectedId}
            inMarathon={isInMarathon(selectedId)}
            onToggleMarathon={toggleMarathon}
            onSelect={setSelectedId}
            onBack={() => setSelectedId(null)}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.background,
  },
  phone: { flex: 1, width: "100%", maxWidth: 480, overflow: "hidden" },
  screen: { flex: 1 },
  hidden: { display: "none" },
  tabs: {
    flexDirection: "row",
    gap: 8,
    paddingTop: 10,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: radius.pill,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.textSecondary,
  },
  tabTextActive: { fontFamily: fonts.bold, color: colors.onPrimary },
});
