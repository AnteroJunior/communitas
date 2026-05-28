import { EventsCard } from "@/components/EventsCard/EventsCard";
import { PostCard } from "@/components/PostCard/PostCard";
import { PostComposer } from "@/components/PostComposer/PostComposer";
import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { ToggleLikePostHelper } from "@/helpers/like-post.helper";
import { IEvent } from "@/interfaces/event.interface";
import { IGroup } from "@/interfaces/group.interface";
import { IPost } from "@/interfaces/post.interface";
import { globalStyle } from "@/styles/global";
import { router } from "expo-router";
import {
    collection,
    limit,
    onSnapshot,
    orderBy,
    query,
    where,
} from "firebase/firestore";
import { useContext, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { user } = useContext(UserContext)!;
  const [posts, setPosts] = useState<IPost[]>([]);
  const [events, setEvents] = useState<IEvent[]>([]);
  const [groups, setGroups] = useState<IGroup[]>([]);
  const [feedError, setFeedError] = useState("");
  const [eventError, setEventError] = useState("");
  const [communityError, setCommunityError] = useState("");

  const formatEventDate = (date: IEvent["date"]) => {
    if (typeof (date as any)?.toDate === "function") {
      return (date as any).toDate().toLocaleDateString("pt-BR");
    }

    return (date as Date).toLocaleDateString("pt-BR");
  };

  useEffect(() => {
    const postsQuery = query(
      collection(db, "posts"),
      where("groupId", "==", ""),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {
        setFeedError("");
        setPosts(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IPost, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setFeedError("Não foi possível carregar o feed no momento.");
      },
    );

    return unsubscribe;
  }, []);

  useEffect(() => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const upcomingEventsQuery = query(
      collection(db, "events"),
      where("date", ">=", startOfToday),
      orderBy("date", "asc"),
      limit(3),
    );

    const unsubscribe = onSnapshot(
      upcomingEventsQuery,
      (snapshot) => {
        setEventError("");
        setEvents(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IEvent, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setEventError("Sem permissão para listar próximos eventos.");
      },
    );

    return unsubscribe;
  }, []);

  useEffect(() => {
    const communityQuery = query(
      collection(db, "groups"),
      orderBy("createdAt", "desc"),
      limit(3),
    );

    const unsubscribe = onSnapshot(
      communityQuery,
      (snapshot) => {
        setCommunityError("");
        setGroups(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IGroup, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setCommunityError("Sem permissão para listar a comunidade.");
      },
    );

    return unsubscribe;
  }, []);

  const handleToggleLike = async (postId: string) => {
    await ToggleLikePostHelper(postId, user.id);
  };

  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={globalStyle.mainTitle} accessibilityRole="header">
            Início
          </Text>
          <Text style={styles.subtitle}>
            Partilhe a caminhada com a comunidade
          </Text>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Próximos eventos
          </Text>
          {eventError ? (
            <Text
              style={styles.errorText}
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
            >
              {eventError}
            </Text>
          ) : events.length ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              style={styles.eventsCarousel}
              contentContainerStyle={styles.eventsCarouselContent}
            >
              {events.map((event) => (
                <View key={event.id} style={styles.eventCardWrapper}>
                  <EventsCard
                    title={event.title}
                    date={formatEventDate(event.date)}
                    global={event.global}
                    time={event.time}
                    location={event.location}
                    invites={event.invites?.length || 0}
                    isAttending={event.invites?.includes(user.id)}
                    onPress={() => router.push(`/(tabs)/events/${event.id}`)}
                  />
                </View>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.emptyText}>
              Sem próximos eventos cadastrados.
            </Text>
          )}
        </View>

        <PostComposer onCreated={() => {}} />

        <View style={styles.postsList}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Publicações
          </Text>
          {feedError ? (
            <Text
              style={styles.errorText}
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
            >
              {feedError}
            </Text>
          ) : null}
          {posts.length ? (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                userId={user.id}
                onToggleLike={handleToggleLike}
              />
            ))
          ) : (
            <View style={styles.emptyBlock}>
              <Text style={styles.emptyText}>Ainda não há publicações.</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  header: {
    gap: 4,
  },
  subtitle: {
    color: "#595959",
    fontSize: 16,
  },
  postsList: {
    gap: 12,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1F1F1F",
  },
  emptyBlock: {
    alignItems: "center",
    paddingVertical: 30,
  },
  emptyText: {
    color: "#666",
  },
  errorText: {
    color: "#B42318",
    fontSize: 14,
  },
  eventsCarousel: {
    marginHorizontal: -20,
  },
  eventsCarouselContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  eventCardWrapper: {
    width: 320,
  },
});
