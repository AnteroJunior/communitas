import { globalStyle } from "@/styles/global";
import { Text, TextStyle } from "react-native";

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
    <Text
      style={{ ...customStyle, ...globalStyle.actionText }}
      onPress={onPress}
    >
      {text}
    </Text>
  );
};

export { ActionText };
