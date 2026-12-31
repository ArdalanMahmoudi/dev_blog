import { Router } from "express";
import { validate } from "../middlewares/validateMiddleware";
import { verifyUserSchema } from "../schema";
import { hashPassword } from "../utils/password";
import { createUser } from "../queries/user";
import { registerLimiter } from "../middlewares/rateLimiter";

const router = Router();

router.post("/register",registerLimiter,validate(verifyUserSchema), async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const hashedPassword = await hashPassword(password);
    await createUser(email, hashedPassword, name);
    res.status(201).json({ message: "Signup Successfully!" });
  } catch (error: any) {
    if (error.sqlState === "23505") {
      res.status(409).json({ error: "Email already exist!" });
      return;
    }
    throw error;
  }
});

export default router;
