import { ActionText } from "@/components/ActionText/ActionText";
import { LoginForm } from "@/components/LoginForm/LoginForm";
import { Logo } from "@/components/Logo/Logo";
import { router } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={style.avoidViewStyle}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Logo />
        <LoginForm />
        <View>
          <Text>
            Não tem conta?{" "}
            <ActionText
              text="Cadastre-se"
              onPress={() => router.push("/create-account")}
            />
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  avoidViewStyle: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
  },
});
