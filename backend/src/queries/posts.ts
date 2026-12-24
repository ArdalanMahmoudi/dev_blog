import { db } from "../prisma/db";

export async function listPublishedPosts(
  page: number,
  limit: number,
  categoryId?: number,
) {
  const offset = (page - 1) * limit;
  return await db.orm.public.Post.where({ published: true, categoryId })
    .orderBy((p) => p.publishedAt.desc())
    .limit(limit)
    .offset(offset)
    .include("category")
    .include("tags", (tag) => tag.select("name", "slug"))
    .include("author", (author) => author.select("name"))
    .all();
}
export async function listPublishedPostsByTag(
  page: number,
  limit: number,
  tagId: number,
) {
  const offset = (page - 1) * limit;
  return await db.orm.public.Post.where({ published: true })
    .where((p) => p.tags.some((t) => t.id.eq(tagId)))
    .orderBy((p) => p.publishedAt.desc())
    .limit(limit)
    .offset(offset)
    .include("category")
    .include("tags", (tag) => tag.select("name", "slug"))
    .include("author", (author) => author.select("name"))
    .all();


}

export async function countPublishedPosts() {
  return await db.orm.public.Post.where({ published: true }).aggregate((a) => ({
    total: a.count(),
  }));
}
export async function getPublishedPostBySlug(slug: string) {
  return await db.orm.public.Post.where({ slug, published: true })
    .include("category")
    .include("tags", (tag) => tag.select("name", "slug"))
    .include("author", (author) => author.select("name"))
    .first();
}

export async function listPublishedPostsByCategoryId(categoryId: number) {
  return await db.orm.public.Post.where({ categoryId, published: true })
    .include("author", (author) => author.select("name"))
    .include("tags", (tag) => tag.select("name", "slug"))
    .all();
}
