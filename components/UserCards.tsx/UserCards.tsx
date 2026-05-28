import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { StyleSheet, Text, View } from "react-native";

const UserCards = ({
  groups,
  events,
  posts,
}: {
  groups: number;
  events: number;
  posts: number;
}) => {
  return (
    <View style={style.view}>
      <View
        style={style.cards}
        accessible
        accessibilityLabel={`${groups} grupos`}
      >
        <Feather name="users" size={28} color={globalStyle.actionText.color} />
        <Text style={style.total}>{groups}</Text>
        <Text style={style.title}>Grupos</Text>
      </View>
      <View
        style={style.cards}
        accessible
        accessibilityLabel={`${events} eventos`}
      >
        <Feather
          name="calendar"
          size={28}
          color={globalStyle.actionText.color}
        />
        <Text style={style.total}>{events}</Text>
        <Text style={style.title}>Eventos</Text>
      </View>
      <View
        style={style.cards}
        accessible
        accessibilityLabel={`${posts} publicações`}
      >
        <Feather
          name="book-open"
          size={28}
          color={globalStyle.actionText.color}
        />
        <Text style={style.total}>{posts}</Text>
        <Text style={style.title}>Posts</Text>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  view: {
    width: "100%",
    paddingHorizontal: 20,
    display: "flex",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFF",
  },
  cards: {
    gap: 10,
    width: "30%",
    paddingVertical: 10,
    alignItems: "center",
    height: "auto",
    backgroundColor: "#F5F3EF",
    borderRadius: 10,
  },
  total: {
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    fontSize: 16,
    fontWeight: "200",
  },
});

export { UserCards };

