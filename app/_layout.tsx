import { UserContext, UserProvider } from "@/context/user-context";
import {
    PlayfairDisplay_400Regular,
    useFonts,
} from "@expo-google-fonts/playfair-display";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useContext, useEffect } from "react";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "(tabs)",
};

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { user } = useContext(UserContext)!;

  return (
    <Stack>
      <Stack.Protected guard={user}>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            contentStyle: { backgroundColor: "white" },
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
            contentStyle: { backgroundColor: "white" },
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen
          name="create-account"
          options={{
            headerShown: true,
            title: "Criar conta",
            contentStyle: { backgroundColor: "white" },
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen
          name="forgot-password"
          options={{
            headerShown: true,
            title: "Recuperar senha",
            contentStyle: { backgroundColor: "white" },
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayfairDisplay_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <UserProvider>
        <RootNavigator />
      </UserProvider>
      <StatusBar hidden />
    </>
  );
}
