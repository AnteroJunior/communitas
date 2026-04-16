import { db } from "@/config/firebase";
import { createEventFormSchema } from "@/schemas/create-event-form.schema";
import {
  arrayUnion,
  collection,
  doc,
  runTransaction,
} from "firebase/firestore";
import * as z from "zod";

const CreateEventHelper = async (
  event: z.infer<typeof createEventFormSchema>,
  userId: string,
): Promise<string> => {
  try {
    if (!userId) {
      throw new Error(
        "Usuário não autenticado. Faça login para criar um evento.",
      );
    }

    const eventRef = doc(collection(db, "events"));
    const userDocRef = doc(db, "users", userId);

    await runTransaction(db, async (transaction) => {
      transaction.set(eventRef, {
        title: event.title,
        description: event.description,
        creatorId: userId,
        createdAt: new Date(),
        date: event.date,
        time: event.time,
        location: event.location,
        global: event.global,
        maxInvites: event.invites ? Number(event.invites) : null,
        coverImageUrl: event.coverImageUrl || "",
        invites: [userId],
      });

      // Usa merge para não depender da existência prévia do documento do usuário.
      transaction.set(
        userDocRef,
        {
          createdEvents: arrayUnion(eventRef.id),
          joinedEvents: arrayUnion(eventRef.id),
        },
        { merge: true },
      );
    });

    return eventRef.id;
  } catch (error: any) {
    console.error("Erro ao criar evento:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para criar evento. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "unauthenticated") {
      throw new Error("Você precisa estar autenticado para criar um evento.");
    }

    throw new Error(error?.message || "Erro ao criar evento. Tente novamente.");
  }
};

export { CreateEventHelper };

