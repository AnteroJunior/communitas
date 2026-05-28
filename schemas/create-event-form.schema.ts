import * as z from "zod";

const createEventFormSchema = z.object({
  title: z.string().trim().min(1, "Título do evento é obrigatório"),
  description: z.string().trim().min(1, "Descrição é obrigatória"),
  date: z.date("O campo data é obrigatório!"),
  time: z.string().trim().min(1, "Horário é obrigatório"),
  location: z.string().trim().min(1, "Local é obrigatório"),
  invites: z.string().optional().default(""),
  global: z.boolean("O campo global é obrigatório!").default(true),
  coverImageUrl: z.string().optional().default(""),
});

export { createEventFormSchema };

