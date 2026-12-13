import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowRightLeft,
  Wallet,
  CircleDollarSign,
} from "lucide-react";
import useProfileStatus from "@/hooks/useProfileStatus";

const TABS = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/deals", label: "Deals", Icon: CircleDollarSign },
  { to: "/transfer", label: "Transfers", Icon: ArrowRightLeft },
  { to: "/account-control", label: "Accounts", Icon: Wallet },
];

const BottomNav = () => {
  const { data: profileStatus } = useProfileStatus();
  if (profileStatus?.role === "ADMIN") return null;
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-30 bg-white border-t border-gray-300">
      <div className="flex">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-1 pt-2.5 pb-2 text-[11px] transition-colors duration-200 ${
                isActive
                  ? "text-blue-700 font-semibold"
                  : "text-gray-500 font-medium"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
