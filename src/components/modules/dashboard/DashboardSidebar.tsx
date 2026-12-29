import { getNavItemsByRole } from "@/lib/navItems";
import { getUserInfo } from "@/services/authService";
import { NavSection } from "@/types/dashboard.types";

const DashboardSidebar = async () => {
  const userInfo = await getUserInfo();
  const navItems: NavSection[] = getNavItemsByRole(userInfo.role);
  return <div></div>;
};

export default DashboardSidebar;
