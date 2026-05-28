import { Text, View } from "react-native";

const Badge = ({
  text,
  backgroundColor,
  color,
}: {
  text: string;
  color: string;
  backgroundColor: string;
}) => {
  return (
    <View style={{ alignItems: "center" }} accessible accessibilityRole="text">
      <Text
        accessibilityLabel={text}
        style={{
          color: color,
          backgroundColor: backgroundColor,
          paddingVertical: 8,
          paddingHorizontal: 16,
          borderRadius: 16,
        }}
      >
        {text}
      </Text>
    </View>
  );
};

export { Badge };

