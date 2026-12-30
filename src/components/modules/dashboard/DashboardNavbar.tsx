import { getDefaultDashboardRoute } from "@/lib/authUtils";
import { getNavItemsByRole } from "@/lib/navItems";
import { getUserInfo } from "@/services/authService";

const DashboardNavbar = async () => {
  const userInfo = await getUserInfo();
  const navItems = getNavItemsByRole(userInfo.role);
  const dashboardHome = getDefaultDashboardRoute(userInfo.role);
  return <div>dashboard navbar</div>;
};

export default DashboardNavbar;
