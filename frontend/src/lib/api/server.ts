import "server-only";
import { getAccessToken } from "../auth";

const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

type MethodsType = (typeof methods)[number];

export async function authenticatedFetch(
  url: string,
  method: MethodsType,
  options :Omit<RequestInit, "method"> = {},
) {
  const token = await getAccessToken();
  if (!token) {
    throw new Error("UNAUTHORIZED");
  }
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);
  return fetch(`${process.env.API_URL}/${url}`, {
    ...options,
    headers,
    method,
  });
}
