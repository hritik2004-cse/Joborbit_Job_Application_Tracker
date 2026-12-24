import { z } from "zod";

export const registerSchema = z.object({
  userName: z.string().min(1).max(40).trim().toLowerCase(),
  email: z.email().transform((email) => email.trim().toLowerCase()),
  password: z.string().min(8),
});

export type RegisterDTO = z.infer<typeof registerSchema>;
