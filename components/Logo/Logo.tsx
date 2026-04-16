import { Image, StyleSheet, View } from "react-native";
import { TextWithSubtitle } from "../TitleWithSubtitle/TitleWithSubtitle";

export const Logo = () => {
  return (
    <View style={{ display: "flex", alignItems: "center" }}>
      <View style={style.logoImage}>
        <Image
          source={require("@/assets/images/splash-icon.png")}
          style={style.logoImageAsset}
          accessibilityIgnoresInvertColors
          accessibilityLabel="Logo Communitas"
        />
      </View>
      <TextWithSubtitle
        title="Communitas"
        subtitle="Comunidade católica universitária"
        style={{
          mainTitle: style.mainTitle,
          secondaryTitle: style.secondaryTitle,
        }}
      />
    </View>
  );
};

const style = StyleSheet.create({
  logoImage: {
    width: 64,
    height: 64,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImageAsset: {
    width: "100%",
    height: "100%",
  },
  mainTitle: {
    fontSize: 32,
    fontFamily: "PlayfairDisplay_400Regular, serif",
    fontWeight: "bold",
    textAlign: "center",
  },
  secondaryTitle: {
    fontSize: 20,
    color: "#555555",
    textAlign: "center",
  },
});
