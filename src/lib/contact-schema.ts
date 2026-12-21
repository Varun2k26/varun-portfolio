import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(255, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
