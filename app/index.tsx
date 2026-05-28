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
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function Login() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={[
          style.avoidViewStyle,
          { paddingBottom: Math.max(insets.bottom, 16) + 24 },
        ]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Logo />
        <LoginForm />
        <View style={style.footer}>
          <Text style={style.footerText}>Não tem conta?</Text>
          <ActionText
            text="Cadastre-se"
            onPress={() => router.push("/create-account")}
          />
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
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  footerText: {
    textAlign: "center",
  },
});
