"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type RegisterResult =
  | { success: true }
  | {
      success: false;
      error: "EMAIL_EXIST" | "UNKNOWN_ERROR" | "NETWORK_ERROR";
    };

type LoginResult =
  | { success: true }
  | {
      success: false;
      error: "EMAIL_OR_PASSWORD_INVALID" | "UNKNOWN_ERROR" | "NETWORK_ERROR";
    };

export async function registerUser(data: {
  name?: string;
  email: string;
  password: string;
}): Promise<RegisterResult> {
  try {
    const res = await fetch(`${process.env.API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, name: data.name?.trim() || undefined }),
    });
    if (res.status === 409) return { success: false, error: "EMAIL_EXIST" };
    if (!res.ok) return { success: false, error: "UNKNOWN_ERROR" };
    return { success: true };
  } catch {
    return { success: false, error: "NETWORK_ERROR" };
  }
}

export async function loginUser(data: {
  email: string;
  password: string;
}): Promise<LoginResult> {
  try {
    const res = await fetch(`${process.env.API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      cache: "no-store",
    });
    if (res.status === 401)
      return { success: false, error: "EMAIL_OR_PASSWORD_INVALID" };
    if (!res.ok) return { success: false, error: "UNKNOWN_ERROR" };

    const { accessToken, refreshToken } = await res.json();
    if (!accessToken || !refreshToken)
      return { success: false, error: "UNKNOWN_ERROR" };

    const cookieStore = await cookies();
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };
    const oldToken = cookieStore.get("refresh_token")?.value;
    if (oldToken) {
      await fetch(`${process.env.API_URL}/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: oldToken }),
      }).catch(() => null);
    }
    cookieStore.set("access_token", accessToken, {
      ...options,
      maxAge: 60 * 14,
    });
    cookieStore.set("refresh_token", refreshToken, {
      ...options,
      maxAge: 60 * 60 * 24 * 7,
    });
    return { success: true };
  } catch {
    return { success: false, error: "NETWORK_ERROR" };
  }
}

export async function logoutUser() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (refreshToken) {
    await fetch(`${process.env.API_URL}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    }).catch(() => null);
  }

  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  redirect("/login");
}
