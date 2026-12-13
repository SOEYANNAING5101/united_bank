import { useUser } from "@clerk/clerk-react";
import { useDashboard } from "@/hooks/useDashboard";
import { usePageState } from "@/hooks/usePageState";
import { Link, useNavigate } from "react-router-dom";
import { Plus, ChevronRight, ShieldCheck } from "lucide-react";
import DashboardSkeleton from "@/components/skeleton/DashboardSkeleton";
import BalancePanel from "@/components/dashboard/BalancePanel";
import EscrowPanel from "@/components/dashboard/EscrowPanel";
import DealsSection from "@/components/dashboard/DealsSection";
import RecentActivity from "@/components/dashboard/RecentActivity";
import SetupChecklist from "@/components/ui/SetupCheckList";
const Dashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const { data: dashboardData, isLoading } = useDashboard();
  const { state, accounts, role } = usePageState();
  // Calculate the time of the day
  const today = new Date();
  const currentHour = today.getHours();
  let timeGreeting = "Good Evening";
  if (currentHour < 12) {
    timeGreeting = "Good Morning";
  } else if (currentHour < 18) {
    timeGreeting = "Good Afternoon";
  }

  // state === "LOADING" || isLoading
  if (state === "LOADING" || isLoading) {
    return <DashboardSkeleton />;
  }
  // state === "UNVERIFIED"
  if (state === "UNVERIFIED") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex w-full md:flex-row flex-col items-center gap-2 justify-between">
          <div>
            <p className="text-gray-500 text-sm">
              {timeGreeting}, {user?.username || "there"}
            </p>
            <p className="text-lg font-semibold text-gray-900">
              Two steps to your first deal
            </p>
          </div>{" "}
        </div>
        <SetupChecklist
          currentStep={2}
          onAction={() => navigate("/onboarding-form")}
        />
      </div>
    );
  }
  // state === "NO_ACCOUNT"
  if (state === "NO_ACCOUNT") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex w-full md:flex-row flex-col items-start gap-2 justify-between">
          <div>
            <p className="text-gray-500 text-sm">
              {timeGreeting}, {user?.username || "there"}
            </p>
            <p className="text-lg font-semibold text-gray-900">
              One step to your first deal
            </p>
          </div>{" "}
        </div>
        <SetupChecklist
          currentStep={3}
          onAction={() => navigate("/open-account")}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
      <div className="flex w-full md:flex-row flex-col items-start gap-2 justify-between">
        <div>
          <p className="text-gray-500 text-sm">
            {timeGreeting}, {user?.username || "there"}
          </p>
          <p className="text-lg  font-semibold text-gray-900">
            Manage your deals and balance
          </p>
        </div>
        {/* Create deal button */}
        <Link
          to="/deals"
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md transition-all duration-200"
        >
          <Plus size={15} />
          <span>Create Deal</span>
        </Link>
      </div>
      {/* Escrow and Balance card */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <EscrowPanel escrow={dashboardData?.data.escrow} />
        </div>
        <div className="lg:col-span-2">
          <BalancePanel accounts={accounts} />
        </div>
      </div>

      {/* Deal section */}
      <DealsSection
        dealStats={dashboardData?.data?.dealStats}
        needsYou={dashboardData?.data?.needsYou}
      />
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <RecentActivity />
        </div>
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="border border-gray-300 bg-white rounded-lg px-6 py-5">
            <span className="block text-xs text-gray-400 uppercase font-semibold mb-2">
              Move Money
            </span>
            {[
              ["Deposit", "deposit"],
              ["Transfer", "transfer"],
              ["Withdraw", "withdraw"],
              ["Send to someone", "send"],
            ].map(([label, tab]) => (
              <Link
                key={tab}
                to={`/transfer?tab=${tab}`}
                className="text-sm text-gray-900 flex items-center justify-between py-3 border-t border-gray-200 first-of-type:border-t-0 hover:bg-gray-50"
              >
                {label} <ChevronRight className="text-gray-400" size={15} />
              </Link>
            ))}
          </div>
          <div className="rounded-lg border border-gray-300 bg-gray-50 px-6 py-5">
            <p className="text-xs font-semibold text-gray-900 uppercase">
              Test mode
            </p>
            <p className="mt-1 text-xs text-gray-500 leading-relaxed">
              No real money moves. Deposit with any future date and any CVC.
            </p>
            <div className="mt-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-gray-900">
                  4000 0000 0000 0077
                </span>
                <span className="text-gray-900">Instant transfer</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-gray-900">
                  4242 4242 4242 4242
                </span>
                <span className="text-gray-900">
                  Normal transfer (7 waiting days)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
