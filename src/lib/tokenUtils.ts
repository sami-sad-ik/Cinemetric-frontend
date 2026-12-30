"use server";

import jwt from "jsonwebtoken";
import { setCookie } from "./cookieUtils";

const getTokenSecordsRemaining = (token: string): number => {
  if (!token) return 0;

  try {
    const tokenPayload = jwt.decode(token);
    if (
      !tokenPayload ||
      typeof tokenPayload === "string" ||
      typeof tokenPayload.exp !== "number"
    ) {
      return 0;
    }
    const remainingSeconds = tokenPayload.exp - Math.floor(Date.now() / 1000);
    return remainingSeconds > 0 ? remainingSeconds : 0;
  } catch {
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

export const isTokenExpiringSoon = async (
  token: string,
  thresholdInSeconds: number = 300,
) => {
  const remainingSeconds =  getTokenSecordsRemaining(token);
  return remainingSeconds > 0 && remainingSeconds <= thresholdInSeconds;
};
export const isTokenExpired = async (token: string) => {
  const remainingSeconds = getTokenSecordsRemaining(token);
  return remainingSeconds <= 0;
};
