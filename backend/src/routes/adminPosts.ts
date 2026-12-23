import { Router } from "express";
import { auth } from "../middlewares/authMiddleware";
import { requireAdmin } from "../middlewares/requireAdmin";
import {
  createPost,
  deletePost,
  findPostById,
  listAllPosts,
  updatePost,
} from "../queries/adminPosts";
import { validate } from "../middlewares/validateMiddleware";
import { createPostSchema, updatePostSchema } from "../schema";
import slugify from "slugify";

const router = Router();

router.use(auth, requireAdmin);

router.get("/", async (req, res) => {
  const listPosts = await listAllPosts();
  res.json(listPosts);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const post = await findPostById(id);
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  res.json(post);
});

router.post("/", validate(createPostSchema), async (req, res) => {
  const { title, categoryId, content, excerpt, published, coverImage, tags} =
    req.body;
  const slug = slugify(title, {
    lower: true,
    strict: true,
    trim: true,
  });

  try {
    const result = await createPost({
      title,
      slug,
      categoryId,
      content,
      excerpt,
      published,
      coverImage,
      authorId: Number(res.locals.userId),
      tags
    });
    res.status(201).json({ message: "Create New Post", data: result });
  } catch (error: any) {
    if (error.sqlState === "P2002") {
      res.status(409).json({ error: "already slug exist" });
      return;
    }
    if (error.sqlState === "P2003") {
      res.status(409).json({ error: "ctegory not found" });
      return;
    }
    throw error;
  }
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const result = await deletePost(id);
  if (!result) {
    res.status(404).json({ error: "Post not found!" });
    return;
  }
  res.status(204).send();
});

router.patch("/:id", validate(updatePostSchema), async (req, res) => {
  const id = Number(req.params.id);

  const { title, content, excerpt, categoryId, published, coverImage, slug, tags } =
    req.body;


  const result = await updatePost(id, {
    title,
    content,
    excerpt,
    categoryId,
    coverImage,
    published,
    slug,
    tags
  });
  if (!result) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  res.json(result);
});

export default router;
