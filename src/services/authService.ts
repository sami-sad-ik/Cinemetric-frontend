"use server";

import { setTokenInCookie } from "@/lib/tokenUtils";
import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getNewTokensWithRefreshToken = async (
  refreshToken: string,
): Promise<boolean> => {
  try {
    const res = await fetch(`${BASE_URL}/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: `refreshToken=${refreshToken}`,
      },
    });
    if (!res.ok) {
      return false;
    }
    const { data } = await res.json();
    const { accessToken, refreshToken: newRefreshToken, sessionToken } = data;
    if (accessToken) {
      await setTokenInCookie("accessToken", accessToken);
    }
    if (refreshToken) {
      await setTokenInCookie("refreshToken", newRefreshToken);
    }
    if (sessionToken) {
      await setTokenInCookie(
        "better-auth.session_token",
        sessionToken,
        60 * 60 * 24,
      );
    }
    return true;
  } catch (error) {
    console.error("Error refreshing token:", error);
    return false;
  }
};

export const getUserInfo = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const sessionToken = cookieStore.get("better-auth.session_token")?.value;
  if (!accessToken) return null;
  const res = await fetch(`${BASE_URL}/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${accessToken} ; better-auth.session_token=${sessionToken}`,
    },
  });
  if (!res.ok) {
    return null;
  }
  const { data } = await res.json();
  return data;
};
