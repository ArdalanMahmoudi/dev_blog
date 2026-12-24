import z from "zod";

export const registerSchema = z.object({
  name: z.string(),
  email: z.string().toLowerCase().email({ error: "Enter a vlid email" }),
  password: z.string().min(8, { error: "At least 8 characters" }),
});

export const loginSchema = z.object({
  email: z.string().toLowerCase().email({ error: "Enter a vlid email" }),
  password: z.string().min(8, { error: "At least 8 characters" }),
});

export const createPostSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  // slug: z.string().min(3, "Slug required"),
  excerpt: z.string().optional(),
  content: z.string().min(1, "Content is required").optional(),
  categoryId: z.string().min(1, "select a Category"),
  coverImage: z
    .instanceof(File, { error: "Cover image is required" })
    .refine((f) => f.size <= 2_000_000, {
      error: "Max 2MB",
    }),
     tags:z.array(
    z.object({
      name:z.string().trim().min(1).max(40)
    })
  ).max(10).default([]),
  tagsInput: z.string().max(40).default(""),
});

export const updatePostSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(3, "Slug required").optional(),
  excerpt: z.string().optional(),
  content: z.string().min(1, "Content is required").optional(),
  categoryId: z.string().min(1, "select a Category"),
  coverImage: z.union([
    z
      .instanceof(File, { error: "Cover image is required" })
      .refine((f) => f.size <= 2_000_000, {
        error: "Max 2MB",
      }),

    z.string().min(1, {
      message: "The image address is not valid.",
    }),
  ]),
  tags: z
    .array(
      z.object({
        id: z.number().int().positive().optional(),
        name: z.string().trim().min(1).max(40),
      }),
    )
    .max(10)
    .default([]),
    tagsInput: z.string().max(40).default(""),
});
