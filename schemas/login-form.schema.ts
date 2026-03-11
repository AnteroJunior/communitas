import * as z from "zod";

const LoginFormSchema = z.object({
  email: z.email("O campo email é obrigatório!"),
  password: z
    .string("O campo senha é obrigatório!")
    .min(8, "A senha precisa ter pelo menos 8 caracteres!"),
});

export { LoginFormSchema };
