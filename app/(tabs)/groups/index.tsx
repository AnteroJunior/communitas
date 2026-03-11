import { GroupsCard } from "@/components/GroupsCard/GroupsCard";
import { db } from "@/config/firebase";
import { IGroup } from "@/interfaces/group.interface";
import { globalStyle } from "@/styles/global";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Groups() {
  const [searchGroups, setSearchGroups] = useState("");
  const [groups, setGroups] = useState<IGroup[]>([]);

  useEffect(() => {
    getDocs(collection(db, "groups")).then((snapshot) => {
      console.log(snapshot.docs);
      setGroups(
        snapshot.docs.map((doc) => ({ ...(doc.data() as IGroup), id: doc.id })),
      );
    });
  }, []);

  const handleChange = (text: string) => {
    if (text.length > 3) {
      setSearchGroups(text);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: "white", paddingHorizontal: 20 }}>
      <SafeAreaView style={{ flex: 1, gap: 20 }}>
        <View style={style.header}>
          <Text style={globalStyle.mainTitle}>Grupos</Text>
          <Pressable
            style={globalStyle.createButton}
            onPress={() => router.push("/(tabs)/groups/create-group")}
          >
            <View style={globalStyle.createButtonInside}>
              <Entypo name="plus" size={24} color="white" />
              <Text style={globalStyle.createButtonText}>Criar</Text>
            </View>
          </Pressable>
        </View>
        <View>
          <TextInput
            value={searchGroups}
            defaultValue=""
            placeholder="Buscar grupos..."
            onChangeText={handleChange}
            style={{ ...globalStyle.input, padding: 20 }}
          />
        </View>
        <View style={{ gap: 10 }}>
          {groups.length ? (
            groups.map((group, index) => (
              <GroupsCard
                key={index}
                groupName={group.name}
                groupMembers={group.members.length}
                groupDescription={group.description}
              />
            ))
          ) : (
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "gray" }}>Nenhum grupo encontrado</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  header: {
    gap: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
