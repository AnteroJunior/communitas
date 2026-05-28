import { UserContext } from "@/context/user-context";
import { CreateCommentHelper } from "@/helpers/create-comment.helper";
import { IComment } from "@/interfaces/comment.interface";
import { CreateCommentFormSchema } from "@/schemas/create-comment-form.schema";
import { globalStyle } from "@/styles/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import * as z from "zod";

import { db } from "@/config/firebase";
import { CustomButton } from "../CustomButton/CustomButton";
import { InputWithLabel } from "../InputWithLabel/InputWithLabel";

interface CommentSectionProps {
  postId: string;
}

const CommentSection = ({ postId }: CommentSectionProps) => {
  const { user } = useContext(UserContext)!;
  const [comments, setComments] = useState<IComment[]>([]);
  const [commentsError, setCommentsError] = useState("");

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(CreateCommentFormSchema),
    defaultValues: {
      postId,
      content: "",
    },
  });

  useEffect(() => {
    const commentsQuery = query(
      collection(db, "posts", postId, "comments"),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(
      commentsQuery,
      (snapshot) => {
        setCommentsError("");
        setComments(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<IComment, "id">),
            id: item.id,
          })),
        );
      },
      () => {
        setCommentsError("Sem permissão para carregar comentários.");
      },
    );

    return unsubscribe;
  }, [postId]);

  const submit = async (
    payload: z.infer<typeof CreateCommentFormSchema>,
  ): Promise<void> => {
    await CreateCommentHelper(
      payload,
      user.id,
      user.displayName || user.name || "Membro",
    );
    reset({ content: "", postId });
  };

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>
        Comentários
      </Text>
      <View style={styles.commentsList}>
        {comments.length ? (
          comments.map((item) => (
            <View key={item.id} style={styles.commentItem}>
              <Text style={styles.commentAuthor}>{item.authorName}</Text>
              <Text style={styles.commentText}>{item.content}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>Seja o primeiro a comentar.</Text>
        )}
      </View>

      {commentsError ? (
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {commentsError}
        </Text>
      ) : null}

      <Controller
        control={control}
        name="content"
        render={({ field: { onChange, onBlur, value } }) => (
          <InputWithLabel
            label="Comentário"
            placeholder="Escreva seu comentário"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            accessibilityHint="Digite um comentário para este post"
          />
        )}
      />

      <CustomButton
        text="Comentar"
        onPress={handleSubmit(submit)}
        disabled={isSubmitting}
        buttonStyle={buttonStyle}
      />
    </View>
  );
};

const buttonStyle = {
  button: globalStyle.actionButton,
  text: { color: "#1A1A1A", fontSize: 16 },
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  commentsList: {
    maxHeight: 180,
  },
  emptyText: {
    color: "#6B6B6B",
    fontSize: 14,
  },
  commentItem: {
    backgroundColor: "#F8F8F8",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  commentAuthor: {
    fontWeight: "700",
    color: "#1A1A1A",
  },
  commentText: {
    color: "#333333",
    marginTop: 2,
  },
  errorText: {
    color: "#B42318",
    fontSize: 14,
  },
});

export { CommentSection };

