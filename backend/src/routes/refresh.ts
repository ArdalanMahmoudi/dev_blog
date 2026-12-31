import { Router } from "express";
import { generateRefreshToken, hashRefreshToken } from "../utils/auth";
import { db } from "../prisma/db";
import { refreshTokenSchema } from "../schema";
import { validate } from "../middlewares/validateMiddleware";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/refresh", validate(refreshTokenSchema), async (req, res) => {
  const { refreshToken } = req.body;
  const tokenHash = hashRefreshToken(refreshToken);
  const tokenRecord = await db.orm.public.RefreshToken.where({ tokenHash })
    .include("user", (u) => u.select("id", "isAdmin"))
    .first();

  if (!tokenRecord) {
    res.status(401).json({ error: "invalid refreshToken" });
    return;
  }

  if (tokenRecord.revokedAt !== null) {
    await db.orm.public.RefreshToken.where({
      userId: tokenRecord.userId,
      revokedAt: null,
    }).updateAll({ revokedAt: new Date() });
    res.status(401).json({ error: "refresh token revoked" });
    return;
  }

  if (tokenRecord.expiresAt.getTime() <= Date.now()) {
    res.status(401).json({ error: "refresh token expired" });
    return;
  }

  const accessToken = jwt.sign(
    { sub: String(tokenRecord.userId), role: tokenRecord.user?.isAdmin },
    process.env.JWT_SECRET!,
    {
      expiresIn: "15m",
    },
  );

  const newRefreshToken = generateRefreshToken();
  const newTokenHash = hashRefreshToken(newRefreshToken);
  const newExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const rotated = await db.transaction(async (tx) => {
    const revoked = await tx.orm.public.RefreshToken.where({
      id: tokenRecord.id,
      revokedAt: null,
    }).updateAll({
      revokedAt: new Date(),
    });

    if (revoked.length === 0) return false;

    await tx.orm.public.RefreshToken.create({
      userId: tokenRecord.userId,
      tokenHash: newTokenHash,
      expiresAt: newExpiresAt,
    });

    return true;
  });

  if (!rotated) {
    res.status(401).json({ error: "refresh token revoked" });
    return;
  }

  return res.status(200).json({ accessToken, refreshToken: newRefreshToken });
});

router.post("/logout", validate(refreshTokenSchema), async (req, res) => {
  const tokenHash = hashRefreshToken(req.body.refreshToken);

  await db.orm.public.RefreshToken.where({
    tokenHash,
    revokedAt: null,
  }).updateAll({ revokedAt: new Date() });

  res.status(204).end();
});

export default router;
