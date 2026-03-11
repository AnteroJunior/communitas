import { globalStyle } from "@/styles/global";
import { Pressable, Text } from "react-native";

interface ICustomButton {
  text: string;
  onPress: () => void;
  buttonStyle?: {
    button?: object;
    text?: object;
  };
}

const CustomButton = ({ text, onPress, buttonStyle }: ICustomButton) => {
  return (
    <Pressable
      onPress={onPress}
      style={buttonStyle?.button || globalStyle.actionButton}
    >
      <Text style={buttonStyle?.text || globalStyle.actionText}>{text}</Text>
    </Pressable>
  );
};

export { CustomButton };
