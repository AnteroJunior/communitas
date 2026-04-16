import { globalStyle } from "@/styles/global";
import { Pressable, Text } from "react-native";

interface ICustomButton {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityHint?: string;
  buttonStyle?: {
    button?: object;
    text?: object;
  };
}

const CustomButton = ({
  text,
  onPress,
  buttonStyle,
  disabled = false,
  accessibilityHint,
}: ICustomButton) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={text}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      hitSlop={8}
      disabled={disabled}
      style={[
        buttonStyle?.button || globalStyle.actionButton,
        disabled ? { opacity: 0.6 } : null,
      ]}
    >
      <Text style={buttonStyle?.text || globalStyle.actionText}>{text}</Text>
    </Pressable>
  );
};

export { CustomButton };

