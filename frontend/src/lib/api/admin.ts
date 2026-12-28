"use server"
import { authenticatedFetch } from "./server";
import { cacheLife, cacheTag } from "next/cache";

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

export async function getUsersAdmin(page:number, limit:number) {
  try {
    const res = await authenticatedFetch(`admin/users?page=${page}&limit=${limit}`, "GET");
    if (!res.ok) {
      return {
        success: false,
        error: `Failed to fetch admin users: ${res.status}`,
      };
    }
    const users = await res.json();
    return {
      success: true,
      data: users.data,
      total:users.total
    };
  } catch (error) {
    return {
      success: false,
      error: `Unable to load admin user ${error}`,
    };
  }
}
