import "server-only"

import { jwtVerify } from "jose";
import { cookies } from "next/headers";

const verifyKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(verifyKey);

export async function getAccessToken() {
  const cookieStore = await cookies();
  return cookieStore.get("access_token")?.value;
}

export async function verifyAccessToken() {
  const token = await getAccessToken();
  if (!token) {
    return;
  }
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return;
  }
}
