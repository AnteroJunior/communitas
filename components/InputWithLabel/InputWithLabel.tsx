import { globalStyle } from "@/styles/global";
import React, { forwardRef } from "react";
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

const InputWithLabel = forwardRef<TextInput, InputWithLabelProps>(
  (
    {
      label,
      placeholder = "",
      inputKeybordType = "default",
      value,
      ...args
    }: InputWithLabelProps,
    ref,
  ) => {
    const labelId = `${label.replace(/\s+/g, "-").toLowerCase()}-label`;

    return (
      <View>
        <Text nativeID={labelId} style={globalStyle.label}>
          {label}
        </Text>
        <TextInput
          ref={ref}
          keyboardType={inputKeybordType}
          style={globalStyle.input}
          placeholder={placeholder}
          allowFontScaling
          accessibilityLabel={label}
          accessibilityHint={placeholder || `Campo ${label}`}
          accessibilityLabelledBy={labelId}
          value={value}
          {...args}
        />
      </View>
    );
  },
);

export { InputWithLabel };

