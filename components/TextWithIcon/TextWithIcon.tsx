import { ReactElement } from "react";
import { Text, View } from "react-native";

const TextWithIcon = ({ text, icon }: { text: string; icon: ReactElement }) => {
  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
      accessible
      accessibilityLabel={text}
    >
      <View accessibilityElementsHidden importantForAccessibility="no">
        {icon}
      </View>
      <Text style={{ color: "white" }}>{text}</Text>
    </View>
  );
};

export { TextWithIcon };

