import z from "zod";

export const registerSchema = z.object({
  name: z.string(),
  email: z.string().toLowerCase().email({error:"Enter a vlid email"}),
  password: z.string().min(8, {error:"At least 8 characters"}),
});

export const loginSchema = z.object({
  email:z.string().toLowerCase().email({error:"Enter a vlid email"}),
  password: z.string().min(8, {error:"At least 8 characters"}),
})