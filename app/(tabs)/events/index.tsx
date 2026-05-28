import { EventsCard } from "@/components/EventsCard/EventsCard";
import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { IEvent } from "@/interfaces/event.interface";
import { globalStyle } from "@/styles/global";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useContext, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Events() {
  const { user } = useContext(UserContext)!;
  const [events, setEvents] = useState<IEvent[]>([]);
  const [eventsError, setEventsError] = useState("");

  const formatEventDate = (date: IEvent["date"]) => {
    if (typeof (date as any)?.toDate === "function") {
      return (date as any).toDate().toLocaleDateString("pt-BR");
    }

    return (date as Date).toLocaleDateString("pt-BR");
  };

  useEffect(() => {
    const eventsQuery = query(
      collection(db, "events"),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(
      eventsQuery,
      (snapshot) => {
        setEventsError("");
        setEvents(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IEvent, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setEventsError("Sem permissão para carregar eventos.");
      },
    );

    return unsubscribe;
  }, []);

  const renderEventCard = ({ item }: { item: IEvent }) => (
    <View style={style.eventItem}>
      <EventsCard
        title={item.title}
        date={formatEventDate(item.date)}
        global={item.global}
        time={item.time}
        location={item.location}
        invites={item.invites?.length || 0}
        isAttending={item.invites?.includes(user.id)}
        onPress={() => router.push(`/(tabs)/events/${item.id}`)}
      />
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={events}
        renderItem={renderEventCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={style.flatListContent}
        ListHeaderComponent={
          <View>
            <View style={style.header}>
              <View style={style.headerTextBlock}>
                <Text style={globalStyle.mainTitle} accessibilityRole="header">
                  Eventos
                </Text>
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
                accessibilityRole="button"
                accessibilityLabel="Criar evento"
                accessibilityHint="Abre o formulário para criar um novo evento"
              >
                <View style={globalStyle.createButtonInside}>
                  <Entypo name="plus" size={24} color="#1A1A1A" />
                  <Text style={globalStyle.createButtonText}>Criar</Text>
                </View>
              </Pressable>
            </View>
            {eventsError ? (
              <Text
                style={style.errorText}
                accessibilityRole="alert"
                accessibilityLiveRegion="polite"
              >
                {eventsError}
              </Text>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          !eventsError ? (
            <View style={{ alignItems: "center", paddingVertical: 40 }}>
              <Text style={{ color: "gray" }}>Nenhum evento encontrado</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  headerTextBlock: {
    flex: 1,
    marginRight: 12,
  },
  flatListContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
  },
  eventItem: {
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    gap: 7,
    justifyContent: "space-between",
    marginBottom: 16,
    alignItems: "center",
  },
  errorText: {
    color: "#B42318",
    fontSize: 14,
    marginBottom: 10,
  },
});
