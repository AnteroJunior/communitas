import { Stack } from "expo-router";

export default function EventsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          contentStyle: { backgroundColor: "white" },
        }}
      />
      <Stack.Screen
        name="create-event"
        options={{
          headerShown: true,
          title: "Criar evento",
          contentStyle: { backgroundColor: "white" },
        }}
      />
      <Stack.Screen
        name="[eventId]"
        options={{
          headerShown: true,
          title: "Detalhes do evento",
          contentStyle: { backgroundColor: "white" },
        }}
      />
    </Stack>
  );
}
