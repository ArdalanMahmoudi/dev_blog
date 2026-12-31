import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function auth(req: Request, res: Response, next: NextFunction) {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
  if (scheme !== "Bearer" || !token) {
    res.status(401).json({ error: "Missing token!" });
    return;
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!, {
      algorithms: ["HS256"],
    }) as jwt.JwtPayload;
    res.locals.userId = payload.sub;
    res.locals.isAdmin = payload.role === true;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token!" });
  }
}

export function adminOnly(req: Request, res: Response, next: NextFunction) {
  if (!res.locals.isAdmin) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  next();
}