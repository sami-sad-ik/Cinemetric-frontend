/* eslint-disable @typescript-eslint/no-explicit-any */
import { loginAction } from "@/app/(commonlayout)/(auth)/login/_action";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ILoginPayload } from "@/zod/auth.validation";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const LoginForm = () => {
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: ILoginPayload) => loginAction(payload),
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
        console.log("Login error:", error);
        setServerError(error.message || "An error occurred during login");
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
          className="space-y-4"></form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;
