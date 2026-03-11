import { CreateEventForm } from "@/components/CreateEventForm/CreateEventForm";
import { KeyboardAvoidingView, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateGroup() {
  return (
    <ScrollView>
      <SafeAreaView
        style={{
          flex: 1,
          gap: 20,
          justifyContent: "space-between",
        }}
      >
        <KeyboardAvoidingView>
          <CreateEventForm />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScrollView>
  );
}
