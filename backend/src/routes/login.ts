import { Router } from "express";
import { loginUserSchema } from "../schema";
import { validate } from "../middlewares/validateMiddleware";
import { findUserByEmail } from "../queries/user";
import { hashPassword, verifyPassword } from "../utils/password";
import jwt from "jsonwebtoken";
import { loginLimiter } from "../middlewares/rateLimiter";
import { generateRefreshToken, hashRefreshToken } from "../utils/auth";
import { db } from "../prisma/db";

const router = Router();
const dummyHashPromise = hashPassword("dummy-password");

router.post(
  "/login",
  loginLimiter,
  validate(loginUserSchema),
  async (req, res) => {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    const isValid = await verifyPassword(
      password,
      user?.password ?? (await dummyHashPromise),
    );

    if (!user || !isValid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    const accessToken = jwt.sign(
      { sub: String(user.id), role: user.isAdmin },
      process.env.JWT_SECRET!,
      {
        expiresIn: "15m",
      },
    );
    const refreshToken = generateRefreshToken();
    const tokenHash = hashRefreshToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await db.orm.public.RefreshToken.create({
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    res.status(200).json({ accessToken, refreshToken });
  },
);

export default router;
