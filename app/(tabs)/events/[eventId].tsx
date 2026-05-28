import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { ToggleEventAttendanceHelper } from "@/helpers/toggle-event-attendance.helper";
import { IEvent } from "@/interfaces/event.interface";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams } from "expo-router";
import { doc, onSnapshot } from "firebase/firestore";
import { useContext, useEffect, useMemo, useState } from "react";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EventDetail() {
  const { eventId } = useLocalSearchParams<{ eventId: string }>();
  const { user } = useContext(UserContext)!;
  const [event, setEvent] = useState<IEvent | null>(null);
  const [eventError, setEventError] = useState("");
  const [isSavingPresence, setIsSavingPresence] = useState(false);

  useEffect(() => {
    if (!eventId) {
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, "events", eventId),
      (snapshot) => {
        setEventError("");

        if (!snapshot.exists()) {
          setEvent(null);
          return;
        }

        setEvent({
          ...(snapshot.data() as Omit<IEvent, "id">),
          id: snapshot.id,
        });
      },
      () => {
        setEventError("Sem permissão para visualizar este evento.");
      },
    );

    return unsubscribe;
  }, [eventId]);

  const formattedDate = useMemo(() => {
    if (!event) {
      return "";
    }

    const rawDate =
      typeof (event.date as any)?.toDate === "function"
        ? (event.date as any).toDate()
        : new Date(event.date as Date);

    return rawDate.toLocaleDateString("pt-BR");
  }, [event]);

  const isAttending = useMemo(() => {
    if (!event || !user?.id) {
      return false;
    }

    return event.invites?.includes(user.id);
  }, [event, user?.id]);

  const attendeesCount = event?.invites?.length || 0;
  const maxAttendeesLabel =
    typeof event?.maxInvites === "number" ? ` / ${event.maxInvites}` : "";

  const handleToggleAttendance = async () => {
    if (!event?.id) {
      return;
    }

    try {
      setIsSavingPresence(true);
      const attending = await ToggleEventAttendanceHelper(event.id, user.id);
      alert(
        attending
          ? "Presença confirmada com sucesso!"
          : "Sua presença foi cancelada.",
      );
    } catch (error: any) {
      alert(
        error?.message ||
          "Não foi possível atualizar sua participação neste evento.",
      );
    } finally {
      setIsSavingPresence(false);
    }
  };

  if (!event) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {eventError || "Evento não encontrado."}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          {event.coverImageUrl ? (
            <Image
              source={{ uri: event.coverImageUrl }}
              style={styles.coverImage}
              accessibilityLabel="Capa do evento"
              accessibilityIgnoresInvertColors
            />
          ) : null}

          <View style={styles.badgeRow}>
            <Text style={styles.eventTypeBadge}>
              {event.global ? "Evento Global" : "Evento do Grupo"}
            </Text>
          </View>

          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.description}>{event.description}</Text>

          <View style={styles.metaRow}>
            <Feather name="calendar" size={18} color="#2D3A57" />
            <Text style={styles.metaText}>{formattedDate}</Text>
          </View>

          <View style={styles.metaRow}>
            <Feather name="clock" size={18} color="#2D3A57" />
            <Text style={styles.metaText}>{event.time}</Text>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={18} color="#2D3A57" />
            <Text style={styles.metaText}>{event.location}</Text>
          </View>

          <View style={styles.metaRow}>
            <Feather name="users" size={18} color="#2D3A57" />
            <Text style={styles.metaText}>
              {attendeesCount}
              {maxAttendeesLabel} confirmados
            </Text>
          </View>
        </View>

        <View style={styles.commentsBlock}>
          <Text style={styles.commentsTitle}>Participação e comentários</Text>
          <Text style={styles.commentsText}>
            Em breve você poderá comentar diretamente nesta tela. A confirmação
            de presença já está disponível abaixo.
          </Text>
        </View>

        <Pressable
          onPress={handleToggleAttendance}
          disabled={isSavingPresence}
          style={[
            globalStyle.actionButton,
            styles.attendanceButton,
            isAttending ? styles.attendingButton : null,
            isSavingPresence ? styles.disabledButton : null,
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            isAttending ? "Cancelar participação" : "Confirmar presença"
          }
          accessibilityHint="Alterna sua presença neste evento"
          accessibilityState={{
            disabled: isSavingPresence,
            busy: isSavingPresence,
          }}
        >
          <Text style={styles.attendanceButtonText}>
            {isSavingPresence
              ? "Salvando..."
              : isAttending
                ? "Cancelar participação"
                : "Confirmar presença"}
          </Text>
        </Pressable>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    padding: 20,
  },
  card: {
    backgroundColor: "#EFF3FA",
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  coverImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },
  badgeRow: {
    marginTop: 4,
    marginBottom: 2,
  },
  eventTypeBadge: {
    backgroundColor: "#4C5972",
    color: "#FFF",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontWeight: "600",
    fontSize: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  description: {
    color: "#4A4A4A",
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaText: {
    color: "#2D3A57",
  },
  commentsBlock: {
    gap: 10,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  commentsText: {
    color: "#555",
    lineHeight: 20,
  },
  attendanceButton: {
    marginTop: 4,
  },
  attendingButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8B130",
  },
  disabledButton: {
    opacity: 0.7,
  },
  attendanceButtonText: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#666",
  },
});
