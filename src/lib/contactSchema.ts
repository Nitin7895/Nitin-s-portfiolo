import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please add your name."),
  email: z.string().trim().email("That email doesn't look right."),
  message: z.string().trim().min(10, "A few more words please (10+ characters).").max(4000, "Please keep it under 4000 characters."),
  website: z.string().max(0).optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
