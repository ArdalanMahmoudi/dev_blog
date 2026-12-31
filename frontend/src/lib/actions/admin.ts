"use server";
import { CreatePostValues, UpdatePostValues } from "@/types";
import { updateTag } from "next/cache";
import { authenticatedFetch } from "../api/server";
import { requireAdmin } from "../dal";

type HandlerPostResult = { success: true } | { success: false; error: string };

export async function createPost(
  data: Omit<CreatePostValues, "coverImage" | "tagsInput"> & {
    coverImage: string;
    published: boolean;
  },
): Promise<HandlerPostResult> {
  await requireAdmin();
  try {
    const result = await authenticatedFetch("admin/posts", "POST", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!result.ok) {
      return { success: false, error: "Failed to create post " };
    }
    updateTag("posts");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Network error" };
  }
}

export async function updatePost(
  data: Omit<UpdatePostValues, "coverImage" | "tagsInput"> & {
    coverImage: string;
    published: boolean;
  },
  id: number,
): Promise<HandlerPostResult> {
  await requireAdmin();
  try {
    const result = await authenticatedFetch(`admin/posts/${id}`, "PATCH", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!result.ok) {
      return { success: false, error: "Failed to update post" };
    }

    updateTag("posts");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function deletePost(id: number): Promise<HandlerPostResult> {
  await requireAdmin();
  try {
    const res = await authenticatedFetch(`admin/posts/${id}`, "DELETE", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      return { success: false, error: "Failed to delete post" };
    }
    updateTag("posts");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function uploadCover(file: File) {
  await requireAdmin();
  try {
    const res = await authenticatedFetch("uploads/cover", "POST", {
      headers: {
        "Content-Type": file.type,
      },
      body: file,
    });

    if (!res.ok) {
      throw new Error(`Failed to upload cover image ${res.status}`);
    }

    const data = await res.json();
    return data.url;
  } catch (error) {
    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function deleteCover(url: string) {
  await requireAdmin();
  const res = await authenticatedFetch("uploads/cover", "DELETE", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!res.ok) {
    return { success: false, error: "Failed to delete cover" };
  }
  return { success: true };
}

export async function createCategory(name: string): Promise<HandlerPostResult> {
  await requireAdmin();
  try {
    const result = await authenticatedFetch("admin/category", "POST", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });
    if (!result.ok) {
      return { success: false, error: `HTTP ${result.status}` };
    }
    updateTag("categories");
    return { success: true };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function deleteCategory(id: number) {
  await requireAdmin();
  try {
    const res = await authenticatedFetch(`admin/category/${id}`, "DELETE", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.status === 409) {
      return {
        success: false,
        error:
          "This category is assigned to one or more posts. Please reassign those posts to another category before deleting it.",
      };
    }
    if (!res.ok) {
      return { success: false, error: "Failed to delete Category" };
    }
    updateTag("categories");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function updateCategory(id: number, name: string) {
  await requireAdmin();
  try {
    const res = await authenticatedFetch(`admin/category/${id}`, "PATCH", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) {
      return { success: false, error: "Failed to update Category" };
    }
    updateTag("categories");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: "Network Error",
    };
  }
}
