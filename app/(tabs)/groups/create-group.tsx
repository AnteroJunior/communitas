import { CreateGroupForm } from "@/components/CreateGroupForm/CreateGroupForm";
import { TextWithSubtitle } from "@/components/TitleWithSubtitle/TitleWithSubtitle";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateGroup() {
  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <SafeAreaView
        style={{
          flex: 1,
          gap: 20,
          justifyContent: "space-between",
        }}
      >
        <View style={{ paddingHorizontal: 20, gap: 20 }}>
          <TextWithSubtitle title="Criar grupo" subtitle="Reúna irmãos na fé" />
        </View>
        <KeyboardAvoidingView>
          <CreateGroupForm />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScrollView>
  );
}
