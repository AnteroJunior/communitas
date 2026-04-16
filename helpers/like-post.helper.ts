import { db } from "@/config/firebase";
import {
    arrayRemove,
    arrayUnion,
    doc,
    getDoc,
    updateDoc,
} from "firebase/firestore";

const ToggleLikePostHelper = async (
  postId: string,
  userId: string,
): Promise<void> => {
  try {
    if (!userId) {
      throw new Error("Usuário não autenticado. Faça login para curtir posts.");
    }

    const postRef = doc(db, "posts", postId);
    const postSnapshot = await getDoc(postRef);

    if (!postSnapshot.exists()) {
      throw new Error("Post não encontrado.");
    }

    const likes = (postSnapshot.data().likes as string[] | undefined) || [];

    await updateDoc(postRef, {
      likes: likes.includes(userId) ? arrayRemove(userId) : arrayUnion(userId),
    });
  } catch (error: any) {
    console.error("Erro ao alternar curtida do post:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para curtir posts. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "not-found") {
      throw new Error("Post não encontrado.");
    }

    throw new Error(error?.message || "Erro ao curtir post. Tente novamente.");
  }
};

export { ToggleLikePostHelper };

