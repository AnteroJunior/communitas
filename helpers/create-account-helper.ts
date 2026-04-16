import { auth, db } from "@/config/firebase";
import { RegisterFormSchema } from "@/schemas/register-form.schema";
import { createUserWithEmailAndPassword, UserCredential } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import * as z from "zod";

const CreateAccountHelper = async (
  event: z.infer<typeof RegisterFormSchema>,
): Promise<UserCredential> => {
  try {
    const response = await createUserWithEmailAndPassword(
      auth,
      event.email,
      event.password,
    );

    if (response.user) {
      const userDocRef = doc(db, "users", response.user.uid);
      await setDoc(userDocRef, {
        email: response.user.email,
        displayName: event.name || "Novo Usuário",
        name: event.name || "Novo Usuário",
        course: event.course,
        year: "",
        role: 2,
        createdAt: new Date(),
        createdEvents: [],
        joinedEvents: [],
        createdGroups: [],
        joinedGroups: [],
        posts: [],
      });
    }

    return response;
  } catch (error: any) {
    console.error("Erro ao criar conta:", error);

    if (error?.code === "permission-denied") {
      throw new Error(
        "Sem permissão para criar conta. Verifique as regras de segurança do Firebase.",
      );
    }

    if (error?.code === "auth/email-already-in-use") {
      throw new Error(
        "Este email já está registrado. Faça login ao invés disso.",
      );
    }

    if (error?.code === "auth/weak-password") {
      throw new Error("A senha deve ter pelo menos 6 caracteres.");
    }

    if (error?.code === "auth/invalid-email") {
      throw new Error("Email inválido. Verifique e tente novamente.");
    }

    throw new Error(error?.message || "Erro ao criar conta. Tente novamente.");
  }
};

export { CreateAccountHelper };

