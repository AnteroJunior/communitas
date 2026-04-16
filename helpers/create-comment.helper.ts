import { db } from "@/config/firebase";
import { CreateCommentFormSchema } from "@/schemas/create-comment-form.schema";
import {
    addDoc,
    collection,
    doc,
    increment,
    updateDoc,
} from "firebase/firestore";
import * as z from "zod";

const CreateCommentHelper = async (
  payload: z.infer<typeof CreateCommentFormSchema>,
  userId: string,
  authorName: string,
): Promise<string> => {
  try {
    if (!userId) {
      throw new Error("Usuário não autenticado. Faça login para comentar.");
    }

    const commentRef = await addDoc(
      collection(db, "posts", payload.postId, "comments"),
      {
        postId: payload.postId,
        authorId: userId,
        authorName,
        content: payload.content,
        createdAt: new Date(),
      },
    );

    await updateDoc(doc(db, "posts", payload.postId), {
      commentsCount: increment(1),
    });

    return commentRef.id;
  } catch (error: any) {
    console.error("Erro ao criar comentário:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para comentar. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "not-found") {
      throw new Error("Post não encontrado.");
    }

    throw new Error(
      error?.message || "Erro ao criar comentário. Tente novamente.",
    );
  }
};

export { CreateCommentHelper };

