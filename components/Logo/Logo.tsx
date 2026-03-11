import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { StyleSheet, View } from "react-native";
import { TextWithSubtitle } from "../TitleWithSubtitle/TitleWithSubtitle";

export const Logo = () => {
  return (
    <View style={{ display: "flex", alignItems: "center" }}>
      <View style={style.logoImage}>
        <MaterialCommunityIcons name="cross-outline" size={36} color="black" />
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
    backgroundColor: "#E3A62D",
    width: 64,
    height: 64,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
