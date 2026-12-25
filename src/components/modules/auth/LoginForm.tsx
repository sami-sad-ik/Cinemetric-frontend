/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { loginAction } from "@/app/(commonlayout)/(auth)/login/_action";
import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ILoginPayload, loginZodSchema } from "@/zod/auth.validation";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface LoginFormProps {
  redirectPath?: string;
}

const LoginForm = ({ redirectPath }: LoginFormProps) => {
  // const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: ILoginPayload) => loginAction(payload, redirectPath),
  });
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      try {
        const result = (await mutateAsync(value)) as any;
        if (!result.success) {
          setServerError(result.message || "Login failed");
        }
      } catch (error: any) {
        const digest = error?.digest;
        const message = error?.message;
        if (
          (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) ||
          (typeof message === "string" && message.includes("NEXT_REDIRECT"))
        ) {
          return;
        }
        setServerError(message || "An error occurred during login");
      }
    },
  });
  return (
    <Card className="w-full max-w-sm mx-auto shadow-md">
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-bold">Welcome Back!</CardTitle>
        <CardDescription>Please enter your credential to login</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          method="POST"
          action="#"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-4">
          <form.Field
            name="email"
            validators={{ onChange: loginZodSchema.shape.email }}>
            {(field) => (
              <AppField
                field={field}
                label="Email"
                type="email"
                placeholder="Enter your email"
              />
            )}
          </form.Field>
          <form.Field
            name="password"
            validators={{
              onChange: loginZodSchema.shape.password,
            }}>
            {(field) => (
              <AppField
                field={field}
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                append={
                  <Button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    variant={"ghost"}
                    size={"icon"}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}>
                    {showPassword ? (
                      <Eye className="size-4" aria-hidden={true} />
                    ) : (
                      <EyeOff className="size-4" aria-hidden={true} />
                    )}
                  </Button>
                }
              />
            )}
          </form.Field>
          <div className="text-right mt-2">
            <Link
              href={"/forgot-password"}
              className="text-sm text-primary hover:underline underline-offset-4">
              Forgot Password?
            </Link>
          </div>
          {serverError && (
            <Alert variant="destructive">
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          <form.Subscribe
            selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
            {([canSubmit, isSubmitting]) => (
              <AppSubmitButton
                isPending={isSubmitting || isPending}
                disabled={!canSubmit}>
                Log In
              </AppSubmitButton>
            )}
          </form.Subscribe>
        </form>
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500">
              Or continue with
            </span>
          </div>
        </div>
        <Button
          variant={"outline"}
          className="w-full"
          onClick={() => {
            const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
            if (!baseUrl) return;

            const loginUrl = new URL(`${baseUrl}/auth/login/google`);
            loginUrl.searchParams.set("redirect", "/dashboard");
            window.location.assign(loginUrl.toString());
          }}>
          <svg
            xmlns="http://w3.org"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-label="Google">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.05 6.62 2.05 12c0 5.38 4.36 10 10.05 10 4.44 0 9.13-3.03 9.13-9.52 0-.84-.12-1.38-.12-1.38z" />
          </svg>
          Sign in with Google
        </Button>
      </CardContent>
      <CardFooter className="justify-center border-t pt-4">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href={"/register"}
            className="text-primary font-medium hover:underline underline-offset-4">
            Register an account
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default LoginForm;
