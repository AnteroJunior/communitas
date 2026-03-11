import { auth, db } from "@/config/firebase";
import { RegisterFormSchema } from "@/schemas/register-form.schema";
import { createUserWithEmailAndPassword, UserCredential } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import * as z from "zod";

const CreateAccountHelper = async (
  event: z.infer<typeof RegisterFormSchema>,
): Promise<UserCredential> => {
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
      course: event.course,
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
};

export { CreateAccountHelper };
