import { auth } from "@/config/firebase";
import { ForgotPasswordFormSchema } from "@/schemas/forgot-password-form.schema";
import { sendPasswordResetEmail } from "firebase/auth";
import * as z from "zod";

const ForgotPasswordHelper = async (
  payload: z.infer<typeof ForgotPasswordFormSchema>,
): Promise<void> => {
  await sendPasswordResetEmail(auth, payload.email);
};

export { ForgotPasswordHelper };

