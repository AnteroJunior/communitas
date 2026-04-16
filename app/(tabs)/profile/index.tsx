import { UserActions } from "@/components/UserActions/UserActions";
import { UserCards } from "@/components/UserCards.tsx/UserCards";
import { UserProfile } from "@/components/UserProfile/UserProfile";
import { UserContext } from "@/context/user-context";
import { useContext } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const { user } = useContext(UserContext)!;

  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <SafeAreaView
        style={{
          flex: 1,
          gap: 20,
          alignItems: "center",
          justifyContent: "space-evenly",
        }}
      >
        <UserProfile />
        <UserCards
          groups={user.createdGroups?.length || 0}
          events={user.createdEvents?.length || 0}
          posts={user.posts?.length || 0}
        />
        <UserActions />
      </SafeAreaView>
    </ScrollView>
  );
}
