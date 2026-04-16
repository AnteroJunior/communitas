import { CreateEventForm } from "@/components/CreateEventForm/CreateEventForm";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateGroup() {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView>
        <SafeAreaView
          style={{
            flex: 1,
            gap: 20,
            justifyContent: "space-between",
          }}
        >
          <CreateEventForm />
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
