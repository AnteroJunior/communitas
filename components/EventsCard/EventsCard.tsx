import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Badge } from "../Badge/Badge";
import { CustomButton } from "../CustomButton/CustomButton";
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

        <CustomButton
          text={data.isAttending ? "Participando" : "Participar"}
          buttonStyle={{
            button: data.isAttending ? style.buttonJoined : style.button,
            text: data.isAttending ? style.buttonTextJoined : style.buttonText,
          }}
          onPress={() => {}}
        />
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
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonJoined: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E3A62D",
  },
  buttonTextJoined: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export { EventsCard };

