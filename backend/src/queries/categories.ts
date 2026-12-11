import { db } from "../prisma/db";

export async function listCategories() {
  const categories = await db.orm.public.Category.include("posts", (post) =>
    post.count(),
  ).all();


  return categories.map(({ posts, ...category}) => (
    {
      ...category,
      count:posts
    }
  ))
}

export async function getCategoryBySlug(slug: string) {
  return await db.orm.public.Category.where({ slug }).first();
}

export async function countPublishedPostsInCategory(categoryId:number) {
  return await db.orm.public.Post.where({categoryId, published:true}).aggregate(p => ({
    total:p.count()
  }))
}
