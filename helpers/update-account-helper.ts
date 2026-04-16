import { db } from "@/config/firebase";
import { EditProfileFormSchema } from "@/schemas/edit-profile-form.schema";
import { doc, updateDoc } from "firebase/firestore";
import * as z from "zod";

const EditProfileFormHelper = async (
  event: z.infer<typeof EditProfileFormSchema>,
  userId: string,
): Promise<boolean> => {
  try {
    if (!userId) {
      throw new Error(
        "Usuário não autenticado. Faça login para atualizar perfil.",
      );
    }

    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      ...event,
      displayName: event.name,
    });
    return true;
  } catch (error: any) {
    console.error("Erro ao atualizar perfil:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para atualizar perfil. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "unauthenticated") {
      throw new Error(
        "Você precisa estar autenticado para atualizar seu perfil.",
      );
    }

    throw new Error(
      error?.message || "Erro ao atualizar perfil. Tente novamente.",
    );
  }
};

export { EditProfileFormHelper };

