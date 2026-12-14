/* eslint-disable @typescript-eslint/no-explicit-any */
import { httpClient } from "@/lib/axios/httpClient";
import { setTokenInCookie } from "@/lib/tokenUtils";
import { ApiErrorResponse } from "@/types/api.types";
import { ILoginResponse } from "@/types/auth.types";
import { ILoginPayload, loginZodSchema } from "@/zod/auth.validation";
import { redirect } from "next/navigation";

export const loginAction = async (
  payload: ILoginPayload,
): Promise<ILoginResponse | ApiErrorResponse> => {
  try {
    const parsedPayload = loginZodSchema.safeParse(payload);
    if (!parsedPayload.success) {
      const firstError =
        parsedPayload.error.issues[0].message || "Invalid payload";
      return {
        success: false,
        message: firstError,
      };
    }
    const response = await httpClient.post<ILoginResponse>(
      "/auth/sign-in/email",

      parsedPayload.data,
    );
    const { accessToken, refreshToken, token } = response.data;
    await setTokenInCookie("accessToken", accessToken);
    await setTokenInCookie("refreshToken", refreshToken);
    await setTokenInCookie("better-auth.session_token", token);

    redirect("/dashboard");
  } catch (error: any) {
    return {
      success: false,
      message: `Login failed: ${error.message || "Unknown error"}`,
    };
  }
};
