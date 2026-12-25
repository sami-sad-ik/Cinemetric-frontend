"use server";

import { setTokenInCookie } from "@/lib/tokenUtils";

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
