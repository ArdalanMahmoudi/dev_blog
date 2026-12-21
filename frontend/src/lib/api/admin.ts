import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { authenticatedFetch } from "./client";

export async function getPosts(page: number, limit: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const res = await fetch(
    `${process.env.API_URL}/posts?page=${page}&limit=${limit}`,
  );
  const posts = await res.json();
  return posts;
}

export async function getCategories() {
  "use cache";
  cacheLife("days");
  cacheTag("categories");
  const res = await fetch(`${process.env.API_URL}/categories`);
  const categories = await res.json();
  return categories;
}

export async function getPostBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const res = await fetch(`${process.env.API_URL}/posts/${slug}`);
  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error(`Failed to load post: ${res.status}`);
  }
  const post = await res.json();
  return post;
}

export async function getCountPostPublished() {
  const res = await fetch(`${process.env.API_URL}/posts/count`);
  if (!res.ok) {
    throw new Error(`Fail to load post ${res.status}`);
  }
  const data = await res.json();
  return data.total;
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag("categories");
  const res = await fetch(`${process.env.API_URL}/categories/${slug}`);
  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error(`Failed to load post: ${res.status}`);
  }

  const data = await res.json();
  return data;
}

export async function getCategoryPosts(
  slug: string,
  page: number,
  limit: number,
) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const res = await fetch(
    `${process.env.API_URL}/categories/${slug}?page=${page}&limit=${limit}`,
  );
  if (res.status === 404) {
    notFound();
  }

  const posts = await res.json();
  return posts;
}

export async function getPostsAdmin() {
  try {
    const res = await authenticatedFetch("admin/posts", "GET");
    if (!res.ok) {
      return {
        success: false,
        error: `Failed to fetch admin posts: ${res.status}`,
      };
    }

    const posts = await res.json();
    return { success: true, data: posts };
  } catch (error) {
    return {
      success: false,
      error: "Unable to load admin posts",
    };
  }
}

export async function getPostAdminById(postId: string) {
  try {
    const id = Number(postId);
    const res = await authenticatedFetch(`admin/posts/${id}`, "GET");
    if (!res.ok) {
      return {
        success: false,
        error: `Failed to fetch admin post: ${res.status}`,
      };
    }
    const post = await res.json();
    return { success: true, data: post };
  } catch (error) {
    return {
      success: false,
      error: "Unable to load admin post",
    };
  }
}

export async function getCategoriesAdmin() {
  try {
    const res = await authenticatedFetch("admin/category", "GET");
    if (!res.ok) {
      return {
        success: false,
        error: `Failed to fetch admin posts: ${res.status}`,
      };
    }
    const categories = await res.json();
    return { success: true, data: categories };
  } catch (error) {
    return {
      success: false,
      error: "Unable to load admin posts",
    };
  }
}

export async function getCategoryById(catId: string) {
  try {
    const id = Number(catId);
    const res = await authenticatedFetch(`admin/category/${id}`, "GET");
    if (!res.ok) {
      return {
        success: false,
        error: `Failed to fetch admin category: ${res.status}`,
      };
    }
    const post = await res.json();
    return { success: true, data: post };
  } catch (error) {
    return {
      success: false,
      error: "Unable to load admin post",
    };
  }
}
