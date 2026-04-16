import { globalStyle } from "@/styles/global";
import {
    KeyboardTypeOptions,
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";

interface InputWithLabelProps extends TextInputProps {
  label: string;
  value: string;
  placeholder?: string;
  inputKeybordType?: KeyboardTypeOptions;
}

const InputWithLabel = ({
  label,
  placeholder = "",
  inputKeybordType = "default",
  value,
  ...args
}: InputWithLabelProps) => {
  return (
    <View>
      <Text style={globalStyle.label}>{label}</Text>
      <TextInput
        keyboardType={inputKeybordType}
        style={globalStyle.input}
        placeholder={placeholder}
        accessibilityLabel={label}
        accessibilityHint={placeholder || `Campo ${label}`}
        accessibilityRole="none"
        value={value}
        {...args}
      />
    </View>
  );
};

export { InputWithLabel };

