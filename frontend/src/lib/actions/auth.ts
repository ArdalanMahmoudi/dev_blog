"use server";

import { cookies } from "next/headers";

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
// Auth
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
    if (res.status === 409) {
      return { success: false, error: "EMAIL_EXIST" };
    }
    if (!res.ok) {
      return { success: false, error: "UNKNOWN_ERROR" };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: "NETWORK_ERROR",
    };
  }
}

//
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
    if (res.status === 401) {
      return { success: false, error: "EMAIL_OR_PASSWORD_INVALID" };
    }
    if (!res.ok) {
      return { success: false, error: "UNKNOWN_ERROR" };
    }

    const result = await res.json();

    if (typeof result.token !== "string" || !result.token) {
      return { success: false, error: "UNKNOWN_ERROR" };
    }

    const cookieStore = await cookies();

    cookieStore.set("access_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 15,
    });
    return { success: true };
  } catch {
    return { success: false, error: "UNKNOWN_ERROR" };
  }
}
