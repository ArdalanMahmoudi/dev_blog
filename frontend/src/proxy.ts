import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const access = request.cookies.get("access_token")?.value;
  const refresh = request.cookies.get("refresh_token")?.value;
  if (access || !refresh) return NextResponse.next();

  const res = await fetch(`${process.env.API_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: refresh }),
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) return NextResponse.next();

  const { accessToken, refreshToken } = await res.json();

  request.cookies.set("access_token", accessToken);
  request.cookies.set("refresh_token", refreshToken);
  const response = NextResponse.next({ request: { headers: request.headers } });

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
  response.cookies.set("access_token", accessToken, { ...options, maxAge: 60 * 14 });
  response.cookies.set("refresh_token", refreshToken, { ...options, maxAge: 60 * 60 * 24 * 7 });
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};