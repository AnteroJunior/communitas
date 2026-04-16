import { db } from "@/config/firebase";
import { CreatePostFormSchema } from "@/schemas/create-post-form.schema";
import {
    addDoc,
    arrayUnion,
    collection,
    doc,
    updateDoc,
} from "firebase/firestore";
import * as z from "zod";

const CreatePostHelper = async (
  payload: z.infer<typeof CreatePostFormSchema>,
  userId: string,
  authorName: string,
): Promise<string> => {
  try {
    if (!userId) {
      throw new Error(
        "Usuário não autenticado. Faça login para criar um post.",
      );
    }

    const postRef = await addDoc(collection(db, "posts"), {
      authorId: userId,
      authorName,
      groupId: payload.groupId || "",
      content: payload.content,
      imageUrl: payload.imageUrl || "",
      likes: [],
      commentsCount: 0,
      createdAt: new Date(),
    });

    await updateDoc(doc(db, "users", userId), {
      posts: arrayUnion(postRef.id),
    });

    return postRef.id;
  } catch (error: any) {
    console.error("Erro ao criar post:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para criar post. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "unauthenticated") {
      throw new Error("Você precisa estar autenticado para criar um post.");
    }

    throw new Error(error?.message || "Erro ao criar post. Tente novamente.");
  }
};

export { CreatePostHelper };

