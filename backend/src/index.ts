import express from "express";
import "dotenv/config"
import postsRouter from "./routes/posts";
import categoriesRouter from "./routes/categories";
import loginRouter from "./routes/login";
import registerRouter from "./routes/register";
import adminPosts from "./routes/adminPosts";
import adminCategories from "./routes/adminCategories"
import cors from "cors"
import uploadRouter from "./routes/upload";
import tagsRouter from "./routes/tags";
import adminUsersRouter from "./routes/adminUsers";
import RefreshRouter from "./routes/refresh";

const app = express();
app.set("trust proxy", 1);
app.use(express.json());
app.use(cors({
  origin:"http://localhost:3000"
}))
app.use("/posts", postsRouter)
app.use("/categories", categoriesRouter)
app.use("/tags", tagsRouter)
app.use("/auth", loginRouter)
app.use("/auth", registerRouter)
app.use("/auth", RefreshRouter)
app.use("/admin/posts", adminPosts)
app.use("/admin/category", adminCategories)
app.use("/admin/users", adminUsersRouter)
app.use("/uploads", uploadRouter)

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/v", (req, res) => {
  res.json({ project: "dev-blog", version: 1 });
});



const port = process.env.PORT ?? 4000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
