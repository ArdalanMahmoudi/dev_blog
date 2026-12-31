import "server-only";
import { getAccessToken } from "../auth";

type MethodsType = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function authenticatedFetch(
  url: string,
  method: MethodsType,
  options: Omit<RequestInit, "method"> = {},
) {
  const token = await getAccessToken();
  if (!token) throw new Error("UNAUTHORIZED");

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${process.env.API_URL}/${url}`, {
    ...options,
    headers,
    method,
  });
  if (res.status === 401) throw new Error("UNAUTHORIZED");

  return res;
}