"use server";
import { PostFormValues } from "@/types";
import { revalidatePath, updateTag } from "next/cache";
import { cookies } from "next/headers";

type CreatePostResult = { success: true } | { success: false; error: string };

export async function createPost(
  data: Omit<PostFormValues, "coverImage"> & {
    coverImage: string;
    published: boolean;
  },
): Promise<CreatePostResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  try {
    const res = await fetch(`${process.env.API_URL}/admin/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...data,
        coverImage: data.coverImage,
        published: data.published,
      }),
    });
    if (!res.ok) {
      return { success: false, error: "Failed to create post " };
    }
    updateTag("posts");
    updateTag("categories");
    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Network error" };
  }
}

export async function uploadCover(file: File) {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;
  const res = await fetch(`${process.env.API_URL}/uploads/cover`, {
    method: "POST",
    headers: {
      "Content-Type": file.type,
      Authorization: `Bearer ${token}`,
    },
    body: file,
  });

  if (!res.ok) {
    throw new Error(`Failed to upload cover image ${res.status}`);
  }

  const data = await res.json();
  return data.url;
}
