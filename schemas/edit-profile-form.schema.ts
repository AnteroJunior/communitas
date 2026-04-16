import * as z from "zod";

const EditProfileFormSchema = z.object({
  name: z.string("O campo nome é obrigatório!"),
  course: z.string("O campo curso é obrigatório!"),
  year: z.string("O campo ano é obrigatório!"),
  avatarUrl: z.string().optional().default(""),
});

export { EditProfileFormSchema };

