"use server";

import { httpClient } from "@/lib/axios/httpClient";
import { setTokenInCookie } from "@/lib/tokenUtils";
import { ApiErrorResponse } from "@/types/api.types";
import { ILoginResponse } from "@/types/auth.types";
import { IRegisterPayload, registerZodSchema } from "@/zod/auth.validation";
import { redirect } from "next/navigation";

export const registerAction = async (
  payload: IRegisterPayload,
): Promise<ApiErrorResponse | ILoginResponse> => {
  const parsedPayload = registerZodSchema.safeParse(payload);
  if (!parsedPayload.success) {
    return {
      success: false,
      message: parsedPayload.error.issues[0]?.message || "Invalid payload",
    };
  }

  const registrationData = {
    name: parsedPayload.data.name,
    email: parsedPayload.data.email,
    password: parsedPayload.data.password,
  };

  try {
    const response = await httpClient.post<ILoginResponse>(
      "/auth/sign-up/email",
      registrationData,
    );
    const { accessToken, refreshToken, token } = response.data;

    await setTokenInCookie("accessToken", accessToken);
    await setTokenInCookie("refreshToken", refreshToken);
    await setTokenInCookie("better-auth.session_token", token, 60 * 60 * 24);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      message: `Registration failed: ${message}`,
    };
  }

  redirect("/dashboard");
};
