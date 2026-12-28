import type z from "zod";
import { db } from "../prisma/db";
import type { updatePostSchema } from "../schema";
import slugify from "slugify";

interface NewPost {
  title: string;
  slug: string;
  categoryId: number;
  authorId: number;
  content: string;
  excerpt?: string;
  published?: boolean;
  coverImage: string;
  tags: { name: string }[];
}

type UpdatePost = z.infer<typeof updatePostSchema>;

export async function listAllPosts() {
  return await db.orm.public.Post.orderBy((p) => p.createdAt.desc())
    .include("category")
    .include("tags")
    .all();
}

export async function findPostById(id: number) {
  return await db.orm.public.Post.where({ id }).include("tags").first();
}

export async function createPost(input: NewPost) {
  return await db.transaction(async (tx) => {
    const published = input.published ?? false;

    const tags: { slug: string; id: number; name: string }[] = [];

    for (const { name } of [...new Set(input.tags)]) {
      const tag = await tx.orm.public.Tag.upsert({
        create: {
          name,
          slug: slugify(name),
        }, // newTag
        update: {}, // existingTag
        conflictOn: { name },
      });
      tags.push(tag);
    }

    return await tx.orm.public.Post.create({
      title: input.title,
      slug: input.slug,
      categoryId: input.categoryId,
      content: input.content,
      authorId: input.authorId,
      coverImage: input.coverImage,
      published,
      tags: (t) => t.connect(tags.map((t) => ({ id: t.id }))),
      ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
      ...(published && { publishedAt: new Date() }),
    });
  });
}

export async function deletePost(id: number) {
  return await db.orm.public.Post.where({ id }).delete();
}

export async function updatePost(id: number, input: UpdatePost) {
  const fields = [
    "title",
    "slug",
    "content",
    "excerpt",
    "categoryId",
    "coverImage",
  ] as const;
  return await db.transaction(async (tx) => {
    const post = await tx.orm.public.Post.where({ id })
      .include("tags", (tag) => tag.select("id"))
      .first();

    if (!post) return null;
    const currentId = post.tags.map((t) => t.id); // [1,2]
    const inputId = input.tags?.map((t) => t.id); // [2, undefined(newTag)]

    const toDisconnect = input.tags
      ? currentId.filter((t) => !inputId?.includes(t))
      : []; // [1]
    const toCreate = input.tags?.filter((t) => !t.id) ?? []; // [newTag] -> exm [{name:"Node.js", id:undefined}, {name:"Next", id:undefined}]
    const names = [...new Set(toCreate.map((t) => t.name))]; // ["Node.js", "Next"]

    const existing = await tx.orm.public.Tag.where((t) =>
      t.name.in(names),
    ).all();
    const existingNames = existing.map((t) => t.name);
    const missing = names.filter((n) => !existingNames.includes(n));

    const created = missing?.length
      ? await tx.orm.public.Tag.createAll(
          missing.map((name) => ({
            name,
            slug: slugify(name),
          })),
        )
      : [];

    const connectIds = [...existing, ...created].map((t) => ({ id: t.id }));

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

    return await tx.orm.public.Post.where({ id }).updateFirst({
      ...data,
      tags: (t) => [
        t.disconnect(toDisconnect.map((id) => ({ id }))),
        t.connect(connectIds),
      ],
    });
  });
}

