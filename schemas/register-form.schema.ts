import * as z from "zod";

const RegisterFormSchema = z.object({
  name: z.string("O campo nome é obrigatório!"),
  course: z.string("O campo curso é obrigatório!"),
  email: z.email("O campo email é obrigatório!"),
  password: z
    .string("O campo senha é obrigatório!")
    .min(8, "A senha precisa ter pelo menos 8 caracteres!"),
});

export { RegisterFormSchema };
