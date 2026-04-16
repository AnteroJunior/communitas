import * as z from "zod";

const CreateCommentFormSchema = z.object({
  postId: z.string("O post é obrigatório."),
  content: z
    .string("O comentário é obrigatório.")
    .min(1, "O comentário é obrigatório.")
    .max(500, "O comentário deve ter no máximo 500 caracteres."),
});

export { CreateCommentFormSchema };

