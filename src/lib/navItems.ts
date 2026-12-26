import { NavSection } from "@/types/dashboard.types";
import { getDefaultDashboardRoute, UserRole } from "./authUtils";

export const getCommonNavItems = (role: UserRole): NavSection[] => {
  const defaultDashboardRoute = getDefaultDashboardRoute(role);
  return [
    {
      items: [
        {
          label: "Home",
          href: "/",
          icon: "Home",
        },
        {
          label: "Dashboard",
          href: defaultDashboardRoute,
          icon: "LayoutDashboard",
        },
        {
          label: "My Profile",
          href: "/my-profile",
          icon: "User",
        },
      ],
    },
    {
      title: "settings",
      items: [
        {
          label: "Change password",
          href: "/change-password",
          icon: "Settings",
        },
      ],
    },
  ];
};
