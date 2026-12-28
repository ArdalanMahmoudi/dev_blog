import { Router } from "express";
import { countPublishedPostsInTag, getTagsBySlug, listTags } from "../queries/tags";
import { paginatedQuerySchema } from "../schema";
import { listPublishedPostsByTag } from "../queries/posts";

const router = Router();

router.get("/", async (req, res) => {
  const tags = await listTags();
  res.json(tags);
});
router.get("/:slug", async (req, res) => {
  const parsed = paginatedQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });
    return;
  }
  const slug = req.params.slug
  const tag = await getTagsBySlug(slug)
  if (!tag) {
    res.status(404).json({ error: "tag not found!" });
    return; 
  }
  const [posts, total] = await Promise.all([
    listPublishedPostsByTag(parsed.data.page, parsed.data.limit, tag?.id),
    (await countPublishedPostsInTag(tag.id)).total
  ])
  res.json({
    tag,
    data: posts,
    page: parsed.data.page,
    limit: parsed.data.limit,
    total,
  });
});

export default router;
