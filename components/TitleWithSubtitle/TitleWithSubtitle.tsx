import { globalStyle } from "@/styles/global";
import { Text, TextStyle, View } from "react-native";

interface ITextWithSubtitle {
  title: string;
  subtitle: string;
  style?: {
    mainTitle?: TextStyle;
    secondaryTitle?: TextStyle;
  };
}

const TextWithSubtitle = ({ title, subtitle, style }: ITextWithSubtitle) => {
  return (
    <View>
      <Text
        accessibilityRole="header"
        style={{ ...globalStyle.mainTitle, ...style?.mainTitle }}
      >
        {title}
      </Text>
      <Text style={{ ...globalStyle.secondaryTitle, ...style?.secondaryTitle }}>
        {subtitle}
      </Text>
    </View>
  );
};

export { TextWithSubtitle };

