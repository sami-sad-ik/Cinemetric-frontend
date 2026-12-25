import LoginForm from "@/components/modules/auth/LoginForm";
import { Suspense } from "react";

interface LoginParams {
  searchParams: Promise<{ redirect?: string }>;
}

const LoginPageContent = async ({ searchParams }: LoginParams) => {
  const params = await searchParams;
  const redirectPath = params.redirect;
  return <LoginForm redirectPath={redirectPath} />;
};

const LoginPage = ({ searchParams }: LoginParams) => (
  <Suspense fallback={null}>
    <LoginPageContent searchParams={searchParams} />
  </Suspense>
);

export default LoginPage;
