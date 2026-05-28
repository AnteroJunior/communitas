import { Pressable, StyleSheet, Text, View } from "react-native";

import { auth } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { useContext } from "react";

const UserActions = () => {
  const { setUser } = useContext(UserContext)!;

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View
      style={{
        width: "100%",
        gap: 5,
        alignItems: "center",
        padding: 20,
      }}
    >
      <Pressable
        style={style.button}
        onPress={() => router.push("/(tabs)/profile/edit-profile")}
        accessibilityRole="button"
        accessibilityLabel="Editar perfil"
        accessibilityHint="Abre o formulário de edição do perfil"
      >
        <View style={style.view}>
          <Octicons
            name="gear"
            size={28}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <Text>Editar perfil</Text>
        </View>
        <Text>
          <Feather
            name="chevron-right"
            size={28}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
        </Text>
      </Pressable>
      <Pressable
        style={style.button}
        onPress={() => router.push("/(tabs)/groups")}
        accessibilityRole="button"
        accessibilityLabel="Meus grupos"
        accessibilityHint="Abre a lista de grupos"
      >
        <View style={style.view}>
          <Feather
            name="users"
            size={28}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <Text>Meus grupos</Text>
        </View>
        <Text>
          <Feather
            name="chevron-right"
            size={28}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
        </Text>
      </Pressable>
      <Pressable
        style={style.button}
        onPress={() => router.push("/(tabs)/events")}
        accessibilityRole="button"
        accessibilityLabel="Meus eventos"
        accessibilityHint="Abre a lista de eventos"
      >
        <View style={style.view}>
          <Feather
            name="heart"
            size={24}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <Text>Meus eventos</Text>
        </View>
        <Text>
          <Feather
            name="chevron-right"
            size={28}
            color={globalStyle.secondaryTitle.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
        </Text>
      </Pressable>
      <Pressable
        style={{ padding: 20, minHeight: 44, justifyContent: "center" }}
        onPress={logout}
        accessibilityRole="button"
        accessibilityLabel="Sair da conta"
        accessibilityHint="Encerra sua sessão e volta para tela de login"
      >
        <View style={style.view}>
          <MaterialCommunityIcons
            name="logout"
            size={28}
            color={style.logout.color}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <Text style={style.logout}>Sair da conta</Text>
        </View>
      </Pressable>
    </View>
  );
};

const style = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: "#F5F3EF",
    padding: 20,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  view: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    fontWeight: "bold",
    color: "#B00020",
  },
});

export { UserActions };

