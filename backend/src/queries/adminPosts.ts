import type z from "zod";
import { db } from "../prisma/db";
import type { updatePostSchema } from "../schema";
import slugify from "slugify"

interface NewPost {
  title: string;
  slug: string;
  categoryId: number;
  authorId: number;
  content: string;
  excerpt?: string;
  published?: boolean;
  coverImage:string
  tags:{name:string}[]
}

type UpdatePost = z.infer<typeof updatePostSchema>;

export async function listAllPosts() {
  return await db.orm.public.Post.orderBy((p) => p.createdAt.desc()).include("category").all();
}

export async function findPostById(id:number) {
  return await db.orm.public.Post.where({id}).first()
}

export async function createPost(input: NewPost) {
  const published = input.published ?? false;

  return await db.orm.public.Post.create({
    title: input.title,
    slug: input.slug,
    categoryId: input.categoryId,
    content: input.content,
    authorId: input.authorId,
    coverImage:input.coverImage,
    published,
    tags:(t) => t.create(
      input.tags.map((r) => ({
        name:r.name,
        slug:slugify(r.name)
      }))
    ),
    ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
    ...(published && { publishedAt: new Date() }),
  });
}

export async function deletePost(id: number) {
  return await db.orm.public.Post.where({ id }).delete();
}

export async function updatePost(id: number, input: UpdatePost) {
  const fields = ["title", "slug", "content", "excerpt", "categoryId", "coverImage"] as const;
  return await db.transaction(async (tx) => {
    const post = await tx.orm.public.Post.where({ id })
    .include("tags", (tag) => tag.select("id"))
    .first();

    if (!post) return null;
    const currentId = post.tags.map((t) => t.id)
    const inputId = input.tags?.map((t) => t.id)

    const toDisconnect = currentId.filter(t => !inputId?.includes(t))
    const toCreate = input.tags?.filter((t) => !t.id)
    
    const data: Record<string, unknown> = {};

    for (const key of fields) {
      if (input[key] !== undefined) {
        // published
        data[key] = input[key];
      }
    }
    if (input.published !== undefined) {
      data.published = input.published;
      if (input.published === true && !post.publishedAt) {
        data.publishedAt = new Date();
      }
    }


    return await tx.orm.public.Post.where({ id }).update(data);
  });
}
