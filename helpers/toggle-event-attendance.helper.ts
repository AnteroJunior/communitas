import { db } from "@/config/firebase";
import {
    arrayRemove,
    arrayUnion,
    doc,
    runTransaction,
} from "firebase/firestore";

const ToggleEventAttendanceHelper = async (
  eventId: string,
  userId: string,
): Promise<boolean> => {
  if (!eventId) {
    throw new Error("Evento inválido.");
  }

  if (!userId) {
    throw new Error("Usuário não autenticado.");
  }

  const eventRef = doc(db, "events", eventId);
  const userRef = doc(db, "users", userId);

  return runTransaction(db, async (transaction) => {
    const eventSnapshot = await transaction.get(eventRef);

    if (!eventSnapshot.exists()) {
      throw new Error("Evento não encontrado.");
    }

    const eventData = eventSnapshot.data();
    const invites = (eventData.invites as string[] | undefined) || [];
    const creatorId = eventData.creatorId as string | undefined;
    const isAttending = invites.includes(userId);
    const maxInvites =
      typeof eventData.maxInvites === "number" ? eventData.maxInvites : null;

    if (creatorId === userId && isAttending) {
      throw new Error("O organizador do evento não pode cancelar a inscrição.");
    }

    if (!isAttending && maxInvites !== null && invites.length >= maxInvites) {
      throw new Error("Este evento já atingiu o limite de participantes.");
    }

    transaction.update(eventRef, {
      invites: isAttending ? arrayRemove(userId) : arrayUnion(userId),
    });

    if (isAttending) {
      transaction.set(
        userRef,
        {
          joinedEvents: arrayRemove(eventId),
        },
        { merge: true },
      );
    } else {
      const userPayload: Record<string, unknown> = {
        joinedEvents: arrayUnion(eventId),
      };

      if (creatorId === userId) {
        userPayload.createdEvents = arrayUnion(eventId);
      }

      transaction.set(userRef, userPayload, { merge: true });
    }

    return !isAttending;
  });
};

export { ToggleEventAttendanceHelper };

