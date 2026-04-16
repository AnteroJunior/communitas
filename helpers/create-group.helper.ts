import { db } from "@/config/firebase";
import { IGroup } from "@/interfaces/group.interface";
import {
    addDoc,
    arrayUnion,
    collection,
    doc,
    updateDoc,
} from "firebase/firestore";

const CreateGroupHelper = async (
  event: Partial<IGroup>,
  userId: string,
): Promise<string> => {
  try {
    if (!userId) {
      throw new Error(
        "Usuário não autenticado. Faça login para criar um grupo.",
      );
    }

    const docRef = await addDoc(collection(db, "groups"), {
      name: event.name,
      description: event.description,
      creatorId: userId,
      createdAt: new Date(),
      icon: event.icon,
      members: [userId],
    });

    const newGroupId = docRef.id;

    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      createdGroups: arrayUnion(newGroupId),
      joinedGroups: arrayUnion(newGroupId),
    });

    return newGroupId;
  } catch (error: any) {
    console.error("Erro ao criar grupo:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para criar grupo. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "unauthenticated") {
      throw new Error("Você precisa estar autenticado para criar um grupo.");
    }

    throw new Error(error?.message || "Erro ao criar grupo. Tente novamente.");
  }
};

export { CreateGroupHelper };

