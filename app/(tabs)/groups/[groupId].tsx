import { CustomButton } from "@/components/CustomButton/CustomButton";
import { InputWithLabel } from "@/components/InputWithLabel/InputWithLabel";
import { db } from "@/config/firebase";
import { UserContext } from "@/context/user-context";
import { CreatePostHelper } from "@/helpers/create-post.helper";
import { ToggleGroupMembershipHelper } from "@/helpers/toggle-group-membership.helper";
import { IGroup } from "@/interfaces/group.interface";
import { IPost } from "@/interfaces/post.interface";
import { CreatePostFormSchema } from "@/schemas/create-post-form.schema";
import { globalStyle } from "@/styles/global";
import Feather from "@expo/vector-icons/Feather";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams } from "expo-router";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import { useContext, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as z from "zod";

export default function GroupDetail() {
  const { user } = useContext(UserContext)!;
  const { groupId } = useLocalSearchParams<{ groupId: string }>();
  const [group, setGroup] = useState<IGroup | null>(null);
  const [groupPosts, setGroupPosts] = useState<IPost[]>([]);
  const [groupError, setGroupError] = useState("");
  const [postError, setPostError] = useState("");
  const [isMembershipLoading, setIsMembershipLoading] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(CreatePostFormSchema),
    defaultValues: {
      groupId,
      content: "",
      imageUrl: "",
    },
  });

  useEffect(() => {
    if (!groupId) {
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, "groups", groupId),
      (snapshot) => {
        setGroupError("");

        if (!snapshot.exists()) {
          setGroup(null);
          return;
        }

        setGroup({
          ...(snapshot.data() as Omit<IGroup, "id">),
          id: snapshot.id,
        });
      },
      () => {
        setGroupError("Sem permissão para abrir este grupo.");
      },
    );

    return unsubscribe;
  }, [groupId]);

  useEffect(() => {
    if (!groupId) {
      return;
    }

    const postsQuery = query(
      collection(db, "posts"),
      where("groupId", "==", groupId),
    );

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {
        setPostError("");
        setGroupPosts(
          snapshot.docs
            .map((item) => ({
              ...(item.data() as Omit<IPost, "id">),
              id: item.id,
            }))
            .sort((a, b) => {
              const dateA =
                typeof (a.createdAt as any)?.toDate === "function"
                  ? (a.createdAt as any).toDate().getTime()
                  : new Date(a.createdAt as Date).getTime();
              const dateB =
                typeof (b.createdAt as any)?.toDate === "function"
                  ? (b.createdAt as any).toDate().getTime()
                  : new Date(b.createdAt as Date).getTime();

              return dateB - dateA;
            }),
        );
      },
      () => {
        setPostError("Sem permissão para carregar posts deste grupo.");
      },
    );

    return unsubscribe;
  }, [groupId]);

  const isMember = useMemo(() => {
    if (!group) {
      return false;
    }

    return group.members.includes(user.id);
  }, [group, user.id]);

  const isCreator = useMemo(() => {
    return !!group && group.creatorId === user.id;
  }, [group, user.id]);

  const submitMessage = async (
    payload: z.infer<typeof CreatePostFormSchema>,
  ): Promise<void> => {
    if (!group) {
      return;
    }

    if (!isMember) {
      alert("Entre no grupo para enviar mensagens.");
      return;
    }

    await CreatePostHelper(
      {
        ...payload,
        groupId: group.id,
        imageUrl: "",
      },
      user.id,
      user.displayName || user.name || "Membro",
    );

    reset({ content: "", imageUrl: "", groupId: group.id });
  };

  const handleToggleMembership = async () => {
    if (!group) {
      return;
    }

    try {
      setIsMembershipLoading(true);
      const joined = await ToggleGroupMembershipHelper(group.id, user.id);
      alert(joined ? "Você entrou no grupo." : "Você saiu do grupo.");
    } catch (error: any) {
      alert(
        error?.message ||
          "Não foi possível atualizar sua participação no grupo.",
      );
    } finally {
      setIsMembershipLoading(false);
    }
  };

  if (!group) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {groupError || "Grupo não encontrado."}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={{ backgroundColor: "white" }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.icon}>{group.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{group.name}</Text>
              <Text style={styles.description}>{group.description}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Feather name="users" size={20} color="#444" />
              <Text style={styles.sectionTitle}>Membros</Text>
            </View>
            <Text style={styles.memberCount}>
              {group.members.length} participantes
            </Text>

            <Pressable
              onPress={handleToggleMembership}
              disabled={isMembershipLoading || isCreator}
              style={[
                globalStyle.actionButton,
                styles.membershipButton,
                isMember ? styles.leaveButton : null,
                (isMembershipLoading || isCreator) && styles.disabledButton,
              ]}
              accessibilityRole="button"
              accessibilityLabel={
                isMember ? "Sair do grupo" : "Participar do grupo"
              }
              accessibilityHint="Alterna sua participação neste grupo"
              accessibilityState={{
                disabled: isMembershipLoading || isCreator,
                busy: isMembershipLoading,
              }}
            >
              <Text style={styles.membershipButtonText}>
                {isMembershipLoading
                  ? "Salvando..."
                  : isCreator
                    ? "Você é o criador"
                    : isMember
                      ? "Sair do grupo"
                      : "Participar do grupo"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.sectionPosts}>
            <View style={styles.sectionTitleRow}>
              <Feather name="message-circle" size={20} color="#E8B130" />
              <Text style={styles.sectionTitle}>Conversas</Text>
            </View>
            <Text style={styles.sectionSubtitle}>
              Compartilhe mensagens com os participantes do grupo.
            </Text>

            <Controller
              control={control}
              name="content"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputWithLabel
                  label="Mensagem"
                  placeholder={
                    isMember
                      ? "Escreva sua mensagem para o grupo"
                      : "Entre no grupo para conversar"
                  }
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  multiline
                  editable={isMember}
                  accessibilityHint="Campo para enviar mensagem no grupo"
                />
              )}
            />

            <CustomButton
              text="Enviar mensagem"
              onPress={handleSubmit(submitMessage)}
              disabled={!isMember || isSubmitting}
              buttonStyle={buttonStyle}
            />

            {postError ? (
              <Text
                style={styles.errorText}
                accessibilityRole="alert"
                accessibilityLiveRegion="polite"
              >
                {postError}
              </Text>
            ) : null}

            {groupPosts.length ? (
              groupPosts.map((post) => (
                <View key={post.id} style={styles.messageRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {(post.authorName || "M")
                        .split(" ")
                        .slice(0, 2)
                        .map((item) => item[0])
                        .join("")
                        .toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.messageBubble}>
                    <View style={styles.messageHeader}>
                      <Text style={styles.messageAuthor}>
                        {post.authorName}
                      </Text>
                      <Text style={styles.messageTime}>
                        {typeof (post.createdAt as any)?.toDate === "function"
                          ? (post.createdAt as any)
                              .toDate()
                              .toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                          : new Date(post.createdAt as Date).toLocaleTimeString(
                              "pt-BR",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                      </Text>
                    </View>
                    <Text style={styles.messageText}>{post.content}</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyPostText}>Ainda não há conversas.</Text>
            )}
          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContent: {
    paddingBottom: 24,
  },
  container: {
    flex: 1,
    gap: 20,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  icon: {
    fontSize: 34,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#151515",
  },
  description: {
    color: "#5E5E5E",
    marginTop: 4,
  },
  section: {
    backgroundColor: "#F7F7F7",
    borderRadius: 10,
    padding: 14,
    gap: 8,
  },
  membershipButton: {
    marginTop: 6,
  },
  membershipButtonText: {
    color: "#1A1A1A",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  leaveButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8B130",
  },
  disabledButton: {
    opacity: 0.7,
  },
  sectionPosts: {
    gap: 12,
  },
  sectionSubtitle: {
    color: "#5E5E5E",
    fontSize: 14,
  },
  sectionTitleRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  memberCount: {
    color: "#444",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#666",
    fontSize: 16,
  },
  emptyPostText: {
    color: "#666",
    textAlign: "center",
    paddingVertical: 10,
  },
  messageRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ECECEC",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#505050",
  },
  messageBubble: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    borderRadius: 12,
    borderTopLeftRadius: 4,
    padding: 10,
    gap: 4,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  messageAuthor: {
    fontWeight: "700",
    color: "#222",
    fontSize: 13,
  },
  messageTime: {
    color: "#666",
    fontSize: 12,
  },
  messageText: {
    color: "#1F1F1F",
    fontSize: 15,
    lineHeight: 20,
  },
  errorText: {
    color: "#B42318",
  },
});

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#1A1A1A", fontSize: 16 },
};
