import { Router } from "express";
import { countPublishedPostsInCategory, getCategoryBySlug, listCategories } from "../queries/categories";
import {
  countPublishedPosts,
  listPublishedPosts,
  listPublishedPostsByCategoryId,
} from "../queries/posts";
import { paginatedQuerySchema } from "../schema";

const router = Router();

router.get("/:slug", async (req, res) => {
  const parsed = paginatedQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });
    return;
  }
  const slug = req.params.slug;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    res.status(404).json({ error: "Category not found!" });
    return;
  }

  const [posts, total] = await Promise.all([
    listPublishedPosts(parsed.data.page, parsed.data.limit, category.id),
    (await countPublishedPostsInCategory(category.id)).total,
  ]);

  res.json({
    category,
    data: posts,
    page: parsed.data.page,
    limit: parsed.data.limit,
    total,
  });
});
router.get("/", async (req, res) => {
  const categories = await listCategories();
  res.json(categories);
});

export default router;
