import { CreateEventForm } from "@/components/CreateEventForm/CreateEventForm";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function CreateGroup() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={insets.top}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: Math.max(insets.bottom, 24),
            gap: 20,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <CreateEventForm />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
