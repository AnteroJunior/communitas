import * as z from "zod";

const CreateGroupFormSchema = z.object({
  icon: z.string().min(1, "O campo icone é obrigatório!"),
  name: z.string().trim().min(1, "Nome do grupo é obrigatório"),
  description: z
    .string()
    .trim()
    .min(1, "Descrição é obrigatória")
    .max(50, "Limite de 50 caracteres!"),
});

export { CreateGroupFormSchema };

