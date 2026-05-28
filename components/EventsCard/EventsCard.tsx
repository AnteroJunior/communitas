import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Badge } from "../Badge/Badge";
import { TextWithIcon } from "../TextWithIcon/TextWithIcon";

interface IEventsCard {
  global: boolean;
  title: string;
  date: string;
  time: string;
  location: string;
  invites: number;
  isAttending?: boolean;
  onPress?: () => void;
}

const EventsCard = (data: IEventsCard) => {
  return (
    <Pressable
      style={style.container}
      onPress={data.onPress}
      accessibilityRole="button"
      accessibilityLabel={`Abrir evento ${data.title}`}
      accessibilityHint="Abre os detalhes do evento"
    >
      <View style={style.content}>
        <Badge
          backgroundColor="#4C5972"
          color="white"
          text={data.global ? "Evento Global" : "Evento particular"}
        />
        <Text style={style.title}>{data.title}</Text>
        <TextWithIcon
          text={data.date}
          icon={<Feather name="calendar" size={18} color="white" />}
        />
        <TextWithIcon
          text={data.time}
          icon={<Feather name="clock" size={18} color="white" />}
        />
        <TextWithIcon
          text={data.location}
          icon={<Ionicons name="location-outline" size={18} color="white" />}
        />
        <TextWithIcon
          text={`${data.invites} convidados`}
          icon={<Feather name="users" size={18} color="white" />}
        />

        <View
          style={data.isAttending ? style.buttonJoined : style.button}
          accessibilityRole="text"
          accessibilityLabel={
            data.isAttending
              ? "Você está participando deste evento"
              : "Você ainda não confirmou presença"
          }
        >
          <Text
            style={data.isAttending ? style.buttonTextJoined : style.buttonText}
          >
            {data.isAttending ? "Participando" : "Ainda não confirmado"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: "#28395A",
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  content: {
    gap: 10,
    alignItems: "flex-start",
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitle: {
    color: "white",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#E3A62D",
    borderRadius: 10,
    padding: 10,
    minHeight: 44,
    justifyContent: "center",
  },
  buttonText: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonJoined: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E3A62D",
    minHeight: 44,
    justifyContent: "center",
  },
  buttonTextJoined: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export { EventsCard };

