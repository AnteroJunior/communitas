import { db } from "@/config/firebase";
import { EditProfileFormSchema } from "@/schemas/edit-profile-form.schema";
import { doc, updateDoc } from "firebase/firestore";
import * as z from "zod";

const EditProfileFormHelper = async (
  event: z.infer<typeof EditProfileFormSchema>,
  userId: string,
): Promise<boolean> => {
  try {
    console.log(event, userId);
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      ...event,
    });
    return true;
  } catch (error: any) {
    console.error(error);
    return false;
  }
};

export { EditProfileFormHelper };
