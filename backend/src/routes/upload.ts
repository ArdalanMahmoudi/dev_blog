import express, { Router, type Request, type Response } from "express";
import { deleteCoverImageSchema, uploadCoverImageSchema } from "../schema";
import { auth } from "../middlewares/authMiddleware";
import { requireAdmin } from "../middlewares/requireAdmin";
import { validateFile } from "../middlewares/validateMiddlewareFile";
import { randomUUID } from "node:crypto";
import { del, put } from "@vercel/blob";
import { validate } from "../middlewares/validateMiddleware";

const router = Router();

router.use(auth, requireAdmin);

router.post(
  "/cover",
  express.raw({ type: "image/*", limit: "4mb" }),
  validateFile(uploadCoverImageSchema),
  async (req: Request, res: Response) => {
    const contentType = req.headers["content-type"];
    const contentLength = req.headers["content-length"];
    const file = req.body;
    const suffix = contentType?.split("/")[1];

    try {
      if (
        !Buffer.isBuffer(file) ||
        contentType === undefined ||
        contentLength === undefined ||
        file.length === 0
      ) {
        res.status(400).send();
        return;
      }

      const fileName = `${randomUUID()}.${suffix}`;
      const pathName = `covers/${fileName}`;

      // vercel blob
      const blob = await put(pathName, file, {
        access: "public",
        contentType,
      });

      res.status(201).json({
        url: blob.url,
      });
    } catch (error) {
      res.status(500).json({
        message: "Image upload failed",
      });
    }
  },
);

router.delete("/cover", validate(deleteCoverImageSchema),async (req: Request, res: Response) => {
  try {
    const { url } = req.body;
    await del(url);
    res.status(204).end();
  } catch (error) {
    console.error("cover delete failed",error);
    
    res.status(500).json({
      message:"Image deleted failed"
    })
  }
});

export default router;
