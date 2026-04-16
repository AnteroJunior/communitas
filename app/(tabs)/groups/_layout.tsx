import { Stack } from "expo-router";

export default function GroupLayout() {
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
        name="create-group"
        options={{
          headerShown: true,
          title: "Criar grupo",
          contentStyle: { backgroundColor: "white" },
        }}
      />
      <Stack.Screen
        name="[groupId]"
        options={{
          headerShown: true,
          title: "Detalhes do grupo",
          contentStyle: { backgroundColor: "white" },
        }}
      />
    </Stack>
  );
}
