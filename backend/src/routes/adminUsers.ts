import { Router } from "express";
import { auth } from "../middlewares/authMiddleware";
import { requireAdmin } from "../middlewares/requireAdmin";
import { getUsers, userCount } from "../queries/adminUsers";
import { paginatedQuerySchema } from "../schema";

const router = Router();

router.use(auth, requireAdmin);

router.get("/", async (req, res) => {
  const parsed = paginatedQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });
    return;
  }

  const [users, total] = await Promise.all([
    getUsers(parsed.data.page, parsed.data.limit),
    (await userCount()).total,
  ]);

  res.json({
    data: users,
    page: parsed.data.page,
    limit: parsed.data.limit,
    total,
  });
});

export default router;
