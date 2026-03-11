import { EventsCard } from "@/components/EventsCard/EventsCard";
import { globalStyle } from "@/styles/global";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Events() {
  const [events, setEvents] = useState([
    {
      title: "Evento 1",
      global: true,
      date: new Date().toLocaleDateString("pt-BR"),
      time: new Date().getHours() + "h" + new Date().getMinutes(),
      location: "Local 1",
      members: ["Membro 1", "Membro 2", "Membro 3"],
    },
  ]);

  return (
    <ScrollView style={{ backgroundColor: "white", paddingHorizontal: 20 }}>
      <SafeAreaView style={{ flex: 1, gap: 20 }}>
        <View style={style.header}>
          <View style={{ width: "60%" }}>
            <Text style={globalStyle.mainTitle}>Eventos</Text>
            <Text
              style={{
                ...globalStyle.secondaryTitle,
                fontSize: 18,
              }}
            >
              Próximos encontros da comunidade
            </Text>
          </View>
          <Pressable
            style={globalStyle.createButton}
            onPress={() => router.push("/(tabs)/events/create-event")}
          >
            <View style={globalStyle.createButtonInside}>
              <Entypo name="plus" size={24} color="white" />
              <Text style={globalStyle.createButtonText}>Criar</Text>
            </View>
          </Pressable>
        </View>
        <View style={{ gap: 10 }}>
          {events.length ? (
            events.map((event, index) => (
              <EventsCard
                key={index}
                title={event.title}
                date={event.date}
                global={event.global}
                time={event.time}
                location={event.location}
                invites={event.members.length}
              />
            ))
          ) : (
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "gray" }}>Nenhum evento encontrado</Text>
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
