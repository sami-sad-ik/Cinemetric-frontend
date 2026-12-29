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

export const userNavItems: NavSection[] = [
  {
    items: [
      {
        label: "My Reviews",
        href: "/dashboard/my-reviews",
        icon: "Star",
      },
      {
        label: "Watchlist",
        href: "/dashboard/watchlist",
        icon: "Bookmark",
      },
    ],
  },
];

export const adminNavItems: NavSection[] = [
  {
    items: [
      {
        label: "Contents",
        href: "/admin/dashboard/content-management",
        icon: "LayoutDashboard",
      },
      {
        label: "Manage Users",
        href: "/admin/dashboard/user-management",
        icon: "Users",
      },
      {
        label: "Manage Reviews",
        href: "/admin/dashboard/review-management",
        icon: "Star",
      },
    ],
  },
];

export const getNavItemsByRole = (role: UserRole): NavSection[] => {
  const commonNavItems = getCommonNavItems(role);
  switch (role) {
    case "USER":
      return [...commonNavItems, ...userNavItems];
    case "ADMIN":
    case "SUPER_ADMIN":
      return [...commonNavItems, ...adminNavItems];
    default:
      return commonNavItems;
  }
};
