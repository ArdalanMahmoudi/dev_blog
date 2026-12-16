"use server";
import { CreatePostValues, UpdatePostValues } from "@/types";
import { revalidatePath, updateTag } from "next/cache";
import { authenticatedFetch } from "../api/client";

type HandlerPostResult = { success: true } | { success: false; error: string };

export async function createPost(
  data: Omit<CreatePostValues, "coverImage"> & {
    coverImage: string;
    published: boolean;
  },
): Promise<HandlerPostResult> {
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
    revalidatePath("/admin/posts");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Network error" };
  }
}

export async function updatePost(
  data: Omit<UpdatePostValues, "coverImage"> & {
    coverImage: string;
    published: boolean;
  },
  id: number,
): Promise<HandlerPostResult> {
  
  try {
    const result = await authenticatedFetch(`admin/posts/${id}`, "PATCH", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!result.ok) {
      return { success: false, error: `Failed to update post${result.status}` };
    }

    
    updateTag("posts");
    revalidatePath("/admin/posts");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: "Network Error",
    };
  }
}

export async function uploadCover(file: File) {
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
}
