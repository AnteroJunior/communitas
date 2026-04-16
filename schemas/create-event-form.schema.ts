import * as z from "zod";

const createEventFormSchema = z.object({
  title: z.string("O campo titulo é obrigatório!"),
  description: z.string("O campo descricao é obrigatório!"),
  date: z.date("O campo data é obrigatório!"),
  time: z.string("O campo hora é obrigatório!"),
  location: z.string("O campo local é obrigatório!"),
  invites: z.string().optional().default(""),
  global: z.boolean("O campo global é obrigatório!").default(true),
  coverImageUrl: z.string().optional().default(""),
});

export { createEventFormSchema };

