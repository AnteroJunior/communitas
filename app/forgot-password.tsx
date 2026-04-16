import { ForgotPasswordForm } from "@/components/ForgotPasswordForm/ForgotPasswordForm";
import { TextWithSubtitle } from "@/components/TitleWithSubtitle/TitleWithSubtitle";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", gap: 24 }}>
      <View style={{ paddingHorizontal: 20 }}>
        <TextWithSubtitle
          title="Recuperar senha"
          subtitle="Informe seu e-mail para receber o link de redefinição"
        />
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ForgotPasswordForm />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
