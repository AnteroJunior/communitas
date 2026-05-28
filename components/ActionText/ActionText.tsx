import { globalStyle } from "@/styles/global";
import { Pressable, Text, TextStyle } from "react-native";

const ActionText = ({
  text,
  customStyle,
  onPress,
}: {
  text: string;
  customStyle?: TextStyle;
  onPress: () => void;
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={text}
      hitSlop={8}
      style={{ minHeight: 44, justifyContent: "center" }}
    >
      <Text style={{ ...customStyle, ...globalStyle.actionText }}>{text}</Text>
    </Pressable>
  );
};

export { ActionText };

