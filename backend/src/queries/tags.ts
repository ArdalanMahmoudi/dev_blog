import { db } from "../prisma/db";

export async function listTags() {
  const tags = await db.orm.public.Tag.include("posts", (p) => p.count()).all();
  return tags.map((tag) => ({ ...tag, count: tag.posts }));
}

export async function getTagsBySlug(slug:string) {
    return await db.orm.public.Tag.where({slug}).first()
}

export async function countPublishedPostsInTag(tagId:number) {
    return await db.orm.public.Post
    .where({published:true})
    .where((p) => p.tags.some(t => t.id.eq(tagId)))
    .aggregate(p => ({total:p.count()}))
}