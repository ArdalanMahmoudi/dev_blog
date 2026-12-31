import "server-only";

import { redirect } from "next/navigation";
import { verifyAccessToken } from "./auth";

export async function requireAdmin() {
  const session = await verifyAccessToken();

  if (!session) {
    redirect("/login");
  }

  if (session.role !== true) {
    redirect("/");
  }

  return session;
}

export async function redirectIfAuthenticated() {
  if (await verifyAccessToken()) redirect("/");
}
