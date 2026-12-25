import { NextRequest, NextResponse } from "next/server";
import { jwtUtils } from "./lib/jwtUtils";
import {
  getDefaultDashboardRoute,
  getRouteOwner,
  isAuthRoute,
  UserRole,
} from "./lib/authUtils";
import { getNewTokensWithRefreshToken } from "./services/authServices";
import { isTokenExpiringSoon } from "./lib/tokenUtils";

const refreshTokenMiddleware = async (refreshToken: string) => {
  try {
    const refresh = getNewTokensWithRefreshToken(refreshToken);
    if (!refresh) return false;
    return true;
  } catch (error) {
    console.error("Error refreshing token:", error);
    return false;
  }
};

export const proxy = async (request: NextRequest) => {
  try {
    const pathname = request.nextUrl.pathname;
    const accessToken = request.cookies.get("accessToken")?.value;
    const refreshToken = request.cookies.get("refreshToken")?.value;

    const decodedAccessToken =
      accessToken &&
      jwtUtils.verifyToken(accessToken, process.env.JWT_SECRET_KEY as string)
        .data;

    const isValidAccessToken =
      accessToken &&
      jwtUtils.verifyToken(accessToken, process.env.JWT_SECRET_KEY as string)
        .success;
    let userRole: UserRole | null = null;
    if (decodedAccessToken) {
      userRole = decodedAccessToken.role;
    }
    const routeOwner = getRouteOwner(pathname);
    const unifyAdminAndSuperAdminRole =
      userRole === "SUPER_ADMIN" ? "ADMIN" : userRole;
    userRole = unifyAdminAndSuperAdminRole;

    const isAuth = isAuthRoute(pathname);

    //set new refresh token if access token is expired  or about to expire and refresh token is valid
    if (
      isValidAccessToken &&
      refreshToken &&
      (await isTokenExpiringSoon(accessToken))
    ) {
      const requestHeaders = new Headers(request.headers);
      const response = NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
      try {
        const refreshed = await refreshTokenMiddleware(refreshToken);
        if (refreshed) {
          requestHeaders.set("x-token-refreshed", "1");
        }
        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
          headers: response.headers,
        });
      } catch (error) {
        console.error("Error refreshing token:", error);
      }
      return response;
    }

    //rule 1 : user is logged in and trying to access auth route
    if (isAuth && isValidAccessToken) {
      return NextResponse.redirect(
        new URL(getDefaultDashboardRoute(userRole as UserRole), request.url),
      );
    }
    //rule 2 : user is trying to access public route
    if (routeOwner === null) {
      return NextResponse.next();
    }
    //rule 3 : user is not logged in and trying to access protected route
    if (!accessToken || !isValidAccessToken || userRole === null) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    //rule 4 : user is logged in and trying to access common protected route
    if (routeOwner === "COMMON") {
      return NextResponse.next();
    }
    //rule 5 : user is logged in and trying to access role based protected route
    if (
      routeOwner === "ADMIN" ||
      routeOwner === "SUPER_ADMIN" ||
      routeOwner === "USER"
    ) {
      if (routeOwner !== userRole) {
        return NextResponse.redirect(
          new URL(getDefaultDashboardRoute(userRole as UserRole), request.url),
        );
      }
    }
    return NextResponse.next();
  } catch (error) {
    console.error("Error in proxy middleware:", error);
  }
};
