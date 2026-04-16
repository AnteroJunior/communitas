import * as z from "zod";

const ForgotPasswordFormSchema = z.object({
  email: z.email("Informe um e-mail válido."),
});

export { ForgotPasswordFormSchema };

