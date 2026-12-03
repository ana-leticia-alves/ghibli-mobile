import { View, type StyleProp, type ViewStyle } from "react-native";
import { colors } from "../theme";

type Props = {
  size?: number;
  color?: string;
  holeColor?: string;
  style?: StyleProp<ViewStyle>;
};

const HOLES = [
  { x: 0.5, y: 0.23 },
  { x: 0.5, y: 0.77 },
  { x: 0.23, y: 0.5 },
  { x: 0.77, y: 0.5 },
];

export default function FilmReel({
  size = 32,
  color = colors.primary,
  holeColor = colors.background,
  style,
}: Props) {
  const hole = size * 0.25;
  const center = size * 0.12;

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        style,
      ]}
    >
      {HOLES.map((position) => (
        <View
          key={`${position.x}-${position.y}`}
          style={{
            position: "absolute",
            left: position.x * size - hole / 2,
            top: position.y * size - hole / 2,
            width: hole,
            height: hole,
            borderRadius: hole / 2,
            backgroundColor: holeColor,
          }}
        />
      ))}
      <View
        style={{
          position: "absolute",
          left: (size - center) / 2,
          top: (size - center) / 2,
          width: center,
          height: center,
          borderRadius: center / 2,
          backgroundColor: holeColor,
        }}
      />
    </View>
  );
}
