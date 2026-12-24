import { createPostSchema, loginSchema, registerSchema, updatePostSchema } from "@/app/schema";
import z from "zod";

export type Category = {
  id: number;
  name: string;
  slug: string;
  count?: string;
};
export type Tag = {
  id: number;
  name: string;
  slug: string;
  count?: string
};

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string;
  published:boolean
  publishedAt: string | null;
  category: Category;
  author: { name: string | null };
  tags:Tag[]
};

export type User = {
  id: number;
  name?: string;
  email: string;
  password: string;
};
export type Paginated<T> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
};

export type HeroSilder = Pick<
  Post,
  "coverImage" | "excerpt" | "category" | "title" | "slug"
>;

export type PostCardProp = Pick<
  Post,
  "slug" | "title" | "coverImage" | "publishedAt" | "author" 
>;

export type RegisterFormValues = z.infer<typeof registerSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type CreatePostValues = z.infer<typeof createPostSchema>
export type UpdatePostValues = z.infer<typeof updatePostSchema>
