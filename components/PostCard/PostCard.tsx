import { IPost } from "@/interfaces/post.interface";
import Feather from "@expo/vector-icons/Feather";
import { useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { CommentSection } from "../CommentSection/CommentSection";

interface PostCardProps {
  post: IPost;
  userId: string;
  onToggleLike: (postId: string) => Promise<void>;
}

const PostCard = ({ post, userId, onToggleLike }: PostCardProps) => {
  const [showComments, setShowComments] = useState(false);

  const formattedDate = useMemo(() => {
    const rawDate =
      typeof (post.createdAt as any)?.toDate === "function"
        ? (post.createdAt as any).toDate()
        : new Date(post.createdAt as Date);

    return rawDate.toLocaleString("pt-BR");
  }, [post.createdAt]);

  const likedByMe = post.likes.includes(userId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.author}>{post.authorName}</Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      <Text style={styles.content}>{post.content}</Text>
      {post.imageUrl ? (
        <Image
          source={{ uri: post.imageUrl }}
          style={styles.postImage}
          accessibilityLabel="Imagem da publicação"
        />
      ) : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => onToggleLike(post.id)}
          accessibilityRole="button"
          accessibilityLabel={
            likedByMe ? "Descurtir publicação" : "Curtir publicação"
          }
          accessibilityHint="Alterna sua curtida neste post"
          style={styles.actionButton}
        >
          <Feather
            name="heart"
            size={18}
            color={likedByMe ? "#D93535" : "#555"}
          />
          <Text style={styles.actionText}>{post.likes.length}</Text>
        </Pressable>

        <Pressable
          onPress={() => setShowComments((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel={
            showComments ? "Fechar comentários" : "Abrir comentários"
          }
          accessibilityHint="Mostra ou oculta os comentários deste post"
          accessibilityState={{ expanded: showComments }}
          style={styles.actionButton}
        >
          <Feather name="message-circle" size={18} color="#555" />
          <Text style={styles.actionText}>{post.commentsCount}</Text>
        </Pressable>
      </View>

      {showComments ? <CommentSection postId={post.id} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ECECEC",
    padding: 14,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  author: {
    fontWeight: "700",
    fontSize: 16,
    color: "#1A1A1A",
  },
  date: {
    color: "#666",
    fontSize: 12,
  },
  content: {
    color: "#1D1D1D",
    fontSize: 15,
    lineHeight: 22,
  },
  postImage: {
    width: "100%",
    height: 240,
    borderRadius: 10,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 8,
  },
  actionText: {
    color: "#555",
    fontWeight: "600",
  },
});

export { PostCard };

