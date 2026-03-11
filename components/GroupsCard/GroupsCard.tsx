import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { StyleSheet, Text, View } from "react-native";

const GroupsCard = ({
  groupName,
  groupMembers,
  groupDescription,
}: {
  groupName: string;
  groupMembers: number;
  groupDescription: string;
}) => {
  return (
    <View style={style.container}>
      <View style={style.description}>
        <Text style={style.icon}>✝️</Text>
        <View>
          <Text style={style.groupName}>{groupName}</Text>
          <Text style={{ color: "gray" }}>{groupDescription}</Text>
          <View style={style.groupMembers}>
            <Feather name="users" size={16} color="gray" />
            <Text style={{ color: "gray" }}>{groupMembers} membros</Text>
          </View>
        </View>
      </View>
      <Feather
        name="chevron-right"
        size={28}
        color={globalStyle.secondaryTitle.color}
      />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    alignItems: "center",
    backgroundColor: globalStyle.input.backgroundColor,
    padding: 10,
    borderRadius: 10,
  },
  icon: {
    fontSize: 30,
    backgroundColor: "#F0E9DB",
    padding: 10,
    borderRadius: 10,
  },
  description: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  groupName: { fontWeight: "bold", fontSize: 18 },
  groupMembers: { flexDirection: "row", alignItems: "center", gap: 5 },
});

export { GroupsCard };
