import z from "zod";

export const loginUserSchema = z.object({
  email: z.string().toLowerCase().email(),
  password: z.string(),
});

export const verifyUserSchema = z.object({
  name: z.string().trim().min(1).optional(),
  email: z.string().toLowerCase().email(),
  password: z.string().min(8),
});

// ------------Posts---------------
export const paginatedQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

// ------------AdminPosts----------
export const createPostSchema = z.object({
  title: z.string().min(1),
  // slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  content: z.string().min(1),
  excerpt: z.string().optional(),
  published: z.boolean().optional(),
  categoryId: z.coerce.number().int().positive(),
  coverImage: z.url(),
  tags: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(40),
      }),
    )
    .max(10)
    .default([]),
});

export const updatePostSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .optional(),
  content: z.string().min(1).optional(),
  excerpt: z.string().optional(),
  categoryId: z.coerce.number().int().positive(),
  published: z.boolean().optional(),
  coverImage: z.url().optional(),
  tags: z
    .array(
      z.object({
        id: z.number().int().positive().optional(),
        name: z.string().trim().min(1),
      }),
    )
    .default([])
    .optional(),
});

// ------------Admin-Category------------
export const createCategorySchema = z.object({
  name: z.string().min(1),
});

export const updateCategorySchema = z.object({
  name: z.string().min(1).optional(),
});

const MAX_SIZE = 4 * 1024 * 1024; // size file
export const uploadCoverImageSchema = z.object({
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  contentLength: z.coerce.number().int().positive().max(MAX_SIZE),
});
export const deleteCoverImageSchema = z.object({
  url: z
    .string()
    .url()
    .refine(
      (value) => {
        try {
          const parsed = new URL(value);
          const validatePath =
            /^\/covers\/[0-9a-f-]{36}\.(jpg|jpeg|png|webp|avif)$/;

          return (
            parsed.protocol === "https:" &&
            parsed.hostname === process.env.BLOB_HOSTNAME &&
            validatePath.test(parsed.pathname)
          );
        } catch {
          return false;
        }
      },
      {
        error: "Invalid Image URL",
      },
    ),
});

// ----------refresh-token-------------
export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});
