import * as z from "zod";

const CreatePostFormSchema = z.object({
  groupId: z.string().optional().default(""),
  content: z
    .string("O conteúdo do post é obrigatório.")
    .min(1, "O conteúdo do post é obrigatório.")
    .max(1000, "O post deve ter no máximo 1000 caracteres."),
  imageUrl: z.string().optional().default(""),
});

export { CreatePostFormSchema };

