import { EditForm } from "@/components/EditForm/EditForm";
import { TextWithSubtitle } from "@/components/TitleWithSubtitle/TitleWithSubtitle";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile() {
  return (
    <ScrollView>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 20, gap: 20 }}>
          <TextWithSubtitle
            title="Editar perfil"
            subtitle="Atualize suas informações pessoais"
          />
        </View>
        <KeyboardAvoidingView
          style={style.avoidViewStyle}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView style={{ width: "100%" }}>
            <EditForm />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScrollView>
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
