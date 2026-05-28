import { globalStyle } from "@/styles/global";
import { Text } from "react-native";

const ErrorMessage = ({ text }: { text?: string }) => {
  if (!text) return null;

  return (
    <Text
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={globalStyle.errorText}
    >
      {text}
    </Text>
  );
};

export { ErrorMessage };

