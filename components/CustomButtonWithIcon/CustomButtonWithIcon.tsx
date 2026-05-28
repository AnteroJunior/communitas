import { Pressable, Text } from "react-native";

import Feather from "@expo/vector-icons/Feather";

const CustomButtonWithIcon = ({
  iconName,
  label,
  onPress,
}: {
  iconName: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      style={{ minHeight: 44, justifyContent: "center" }}
    >
      <Feather name={iconName} size={24} color="black" />
      <Text>{label}</Text>
    </Pressable>
  );
};

export { CustomButtonWithIcon };

