import { db } from "@/config/firebase";
import {
    arrayRemove,
    arrayUnion,
    doc,
    runTransaction,
} from "firebase/firestore";

const ToggleGroupMembershipHelper = async (
  groupId: string,
  userId: string,
): Promise<boolean> => {
  if (!groupId) {
    throw new Error("Grupo inválido.");
  }

  if (!userId) {
    throw new Error("Usuário não autenticado.");
  }

  const groupRef = doc(db, "groups", groupId);
  const userRef = doc(db, "users", userId);

  return runTransaction(db, async (transaction) => {
    const groupSnapshot = await transaction.get(groupRef);

    if (!groupSnapshot.exists()) {
      throw new Error("Grupo não encontrado.");
    }

    const groupData = groupSnapshot.data();
    const members = (groupData.members as string[] | undefined) || [];
    const creatorId = groupData.creatorId as string | undefined;
    const isMember = members.includes(userId);

    if (creatorId === userId && isMember) {
      throw new Error("O criador do grupo não pode sair dele.");
    }

    transaction.update(groupRef, {
      members: isMember ? arrayRemove(userId) : arrayUnion(userId),
    });

    transaction.set(
      userRef,
      {
        joinedGroups: isMember ? arrayRemove(groupId) : arrayUnion(groupId),
      },
      { merge: true },
    );

    return !isMember;
  });
};

export { ToggleGroupMembershipHelper };

