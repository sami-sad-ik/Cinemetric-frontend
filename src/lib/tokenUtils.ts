"use server";

import jwt, { JwtPayload } from "jsonwebtoken";
import { setCookie } from "./cookieUtils";

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
const getTokenSecordsRemaining = (token: string): number => {
  if (!token) return 0;

  try {
    const tokenPayload = JWT_SECRET_KEY
      ? (jwt.verify(token, JWT_SECRET_KEY) as JwtPayload)
      : (jwt.decode(token) as JwtPayload);
    if (tokenPayload && !tokenPayload.exp) return 0;
    const remainingSeconds = tokenPayload.exp! - Math.floor(Date.now() / 1000);
    return remainingSeconds > 0 ? remainingSeconds : 0;
  } catch (error) {
    console.error("Error decoding token:", error);
    return 0;
  }
};

export const setTokenInCookie = async (
  name: string,
  token: string,
  fallbackMaxAge: number = 60 * 60 * 24, // 1 day in seconds
) => {
  const maxAgeInSeconds = getTokenSecordsRemaining(token);
  await setCookie(name, token, maxAgeInSeconds || fallbackMaxAge);
};
