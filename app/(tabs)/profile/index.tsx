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
          groups={user.createdGroups.length}
          events={user.createdEvents.length}
          posts={user.posts.length}
        />
        <UserActions />
      </SafeAreaView>
    </ScrollView>
  );
}
