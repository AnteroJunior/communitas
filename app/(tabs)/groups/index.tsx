import { GroupsCard } from "@/components/GroupsCard/GroupsCard";
import { db } from "@/config/firebase";
import { IGroup } from "@/interfaces/group.interface";
import { globalStyle } from "@/styles/global";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Groups() {
  const [searchGroups, setSearchGroups] = useState("");
  const [groups, setGroups] = useState<IGroup[]>([]);
  const [groupsError, setGroupsError] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "groups"),
      (snapshot) => {
        setGroupsError("");
        setGroups(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IGroup, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setGroupsError("Sem permissão para carregar grupos.");
      },
    );

    return unsubscribe;
  }, []);

  const handleChange = (text: string) => {
    setSearchGroups(text);
  };

  const visibleGroups = groups.filter((group) => {
    if (searchGroups.trim().length < 2) {
      return true;
    }

    return group.name.toLowerCase().includes(searchGroups.toLowerCase());
  });

  const renderGroupCard = ({ item }: { item: IGroup }) => (
    <View style={style.groupItem}>
      <GroupsCard
        groupName={item.name}
        groupMembers={item.members.length}
        groupDescription={item.description}
        icon={item.icon}
        onPress={() => router.push(`/(tabs)/groups/${item.id}`)}
      />
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={visibleGroups}
        renderItem={renderGroupCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={style.flatListContent}
        scrollEnabled={true}
        ListHeaderComponent={
          <View>
            <View style={style.header}>
              <Text style={globalStyle.mainTitle} accessibilityRole="header">
                Grupos
              </Text>
              <Pressable
                style={globalStyle.createButton}
                onPress={() => router.push("/(tabs)/groups/create-group")}
                accessibilityRole="button"
                accessibilityLabel="Criar grupo"
                accessibilityHint="Abre o formulário para criar um novo grupo"
              >
                <View style={globalStyle.createButtonInside}>
                  <Entypo name="plus" size={24} color="#1A1A1A" />
                  <Text style={globalStyle.createButtonText}>Criar</Text>
                </View>
              </Pressable>
            </View>
            <Text style={style.searchLabel}>Buscar grupos</Text>
            <TextInput
              value={searchGroups}
              defaultValue=""
              placeholder="Buscar grupos..."
              onChangeText={handleChange}
              style={{ ...globalStyle.input, padding: 20, marginBottom: 10 }}
              accessibilityLabel="Buscar grupos"
              accessibilityHint="Digite pelo menos duas letras para filtrar"
            />
            {groupsError ? (
              <Text
                style={style.errorText}
                accessibilityRole="alert"
                accessibilityLiveRegion="polite"
              >
                {groupsError}
              </Text>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          !groupsError ? (
            <View style={{ alignItems: "center", paddingVertical: 40 }}>
              <Text style={{ color: "gray" }}>Nenhum grupo encontrado</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  flatListContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
  },
  groupItem: {
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    marginBottom: 16,
  },
  errorText: {
    color: "#B42318",
    fontSize: 14,
    marginBottom: 10,
  },
  searchLabel: {
    color: "#1F1F1F",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
});
