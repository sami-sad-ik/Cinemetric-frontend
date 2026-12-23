const authRoutes = ["/login", "/register", "/forgot-password"];

export const isAuthRoute = (pathname: string): boolean => {
  return authRoutes.some((route: string) => route === pathname);
};

export interface routeConfig {
  pattern: RegExp[];
  exact: string[];
}

export const commonProtectedRoutes: routeConfig = {
  pattern: [],
  exact: ["/my-profile"],
};

export const userProtectedRoutes: routeConfig = {
  pattern: [/^\/dashboard(\/.*)?$/],
  exact: [],
};

export const adminOrSuperAdminProtectedRoutes: routeConfig = {
  pattern: [/^\/admin\/dashboard(\/.*)?$/],
  exact: [],
};

export const isRouteMatches = (
  pathname: string,
  route: routeConfig,
): boolean => {
  if (route.exact.includes(pathname)) {
    return true;
  }
  return route.pattern.some((pattern: RegExp) => pattern.test(pathname));
};

export const getRouteOwner = (
  pathname: string,
): "USER" | "ADMIN" | "SUPER_ADMIN" | "COMMON" | null => {
  if (isRouteMatches(pathname, userProtectedRoutes)) {
    return "USER";
  }
  if (isRouteMatches(pathname, adminOrSuperAdminProtectedRoutes)) {
    return "SUPER_ADMIN";
  }
  if (isRouteMatches(pathname, adminOrSuperAdminProtectedRoutes)) {
    return "ADMIN";
  }
  if (isRouteMatches(pathname, commonProtectedRoutes)) {
    return "COMMON";
  }
  return null;
};

export const getDefaultRoute = (role: "USER" | "ADMIN" | "SUPER_ADMIN") => {
  if (role === "USER") {
    return "/dashboard";
  }
  if (role === "ADMIN" || role === "SUPER_ADMIN") {
    return "/admin/dashboard";
  }
  return "/";
};
