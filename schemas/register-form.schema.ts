import * as z from "zod";

const RegisterFormSchema = z.object({
  name: z.string().trim().min(1, "Nome de usuário é obrigatório"),
  course: z.string().trim().min(1, "Curso é obrigatório"),
  email: z.email("O campo email é obrigatório!"),
  password: z
    .string("O campo senha é obrigatório!")
    .min(8, "A senha precisa ter pelo menos 8 caracteres!"),
});

export { RegisterFormSchema };

