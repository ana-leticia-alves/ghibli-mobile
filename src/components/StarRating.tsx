import { View, Text, StyleSheet } from "react-native";
import { colors, fonts } from "../theme";

type Props = {
  score: number; // from 0 to 100
};

const STARS = [1, 2, 3, 4, 5];

// TODO Questão 05
export default function StarRating({ score }: Props) {
  return null;
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 2 },
  star: { fontSize: 14, lineHeight: 18, color: colors.border },
  starFilled: { color: colors.primary },
  score: {
    marginLeft: 4,
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.text,
  },
});
