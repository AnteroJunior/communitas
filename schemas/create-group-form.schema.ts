import * as z from "zod";

const CreateGroupFormSchema = z.object({
  icon: z.string().min(1, "O campo icone é obrigatório!"),
  name: z.string("O campo nome é obrigatório!"),
  description: z
    .string("O campo descricao é obrigatório!")
    .max(50, "Limite de 50 caracteres!"),
});

export { CreateGroupFormSchema };
