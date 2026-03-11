import { RegisterForm } from "@/components/RegisterForm/RegisterForm";
import { TextWithSubtitle } from "@/components/TitleWithSubtitle/TitleWithSubtitle";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccount() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20, gap: 20 }}>
        <TextWithSubtitle
          title="Criar conta"
          subtitle="Junte-se à comunidade católica"
        />
      </View>
      <KeyboardAvoidingView
        style={style.avoidViewStyle}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView style={{ width: "100%" }}>
          <RegisterForm />
        </ScrollView>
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
