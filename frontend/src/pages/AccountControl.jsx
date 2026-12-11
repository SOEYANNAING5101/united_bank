import { useNavigate, Link } from "react-router-dom";
import { Plus } from "lucide-react";
import AccountControlSkeleton from "@/components/skeleton/AccountControlSkeleton";
import { usePageState } from "@/hooks/usePageState";
import PageError from "@/components/ui/PageError";
import SetupChecklist from "@/components/ui/SetupCheckList";
import AccountsTable from "@/components/accounts/AccountsTable";
import AccountsCard from "@/components/accounts/AccountsCard";
import { money } from "@/lib/dealDisplay";

const TITLE = "Accounts";
const SUBTITLE = "Your accounts, balances and transfer limits.";
const AccountControl = () => {
  const { state, accounts, retry } = usePageState();
  const navigate = useNavigate();

  if (state === "LOADING") {
    return <AccountControlSkeleton />;
  }
  if (state === "ERROR") {
    return (
      <PageError
        title={TITLE}
        subtitle={SUBTITLE}
        heading="We couldn't load your accounts"
        onRetry={() => retry()}
      />
    );
  }
  if (state === "UNVERIFIED") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="md:text-2xl text-xl font-semibold">{TITLE}</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Verify your profile to open an account.
          </p>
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
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="md:text-2xl text-xl font-semibold">{TITLE}</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Open your first account to get started.
          </p>
        </div>
        <SetupChecklist
          currentStep={3}
          onAction={() => navigate("/open-account")}
        />
      </div>
    );
  }
  const hasBothTypes =
    accounts.some((a) => a.account_type === "checking") &&
    accounts.some((a) => a.account_type === "saving");
  const total = accounts.reduce((sum, a) => sum + Number(a.balance), 0);
  return (
    <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-1 mb-2">
        <div className="flex flex-col gap-1">
          <p className="md:text-2xl text-xl font-semibold">{TITLE}</p>
          <p className="text-gray-500 text-xs md:text-sm ">{SUBTITLE}</p>
        </div>
        <div className="hidden md:flex flex-col items-end gap-1 shrink-0">
          {hasBothTypes ? (
            <button
              type="button"
              disabled
              className="bg-gray-300 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Plus size={15} /> Open account
            </button>
          ) : (
            <Link
              to="/open-account"
              className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md transition-all duration-200"
            >
              <Plus size={15} />
              <span>Open account</span>
            </Link>
          )}
          {hasBothTypes && (
            <p className="text-[11px] text-gray-500">
              You have both account types.
            </p>
          )}
        </div>
      </div>
      {/* Balance */}
      <div className="border border-gray-300 bg-white rounded-lg px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Available across {accounts.length}{" "}
          {accounts.length === 1 ? "account" : "accounts"}
        </p>
        <p className="mt-2 text-gray-900 font-bold tracking-wide leading-none text-xl md:text-2xl">
          {money(total)}
        </p>
      </div>
      {/* Desktop */}
      <div className="hidden md:block">
        <AccountsTable accounts={accounts} />
      </div>
      {/* Mobile */}
      <div className="md:hidden flex flex-col gap-3">
        {accounts.map((a) => (
          <AccountsCard key={a.account_id} account={a} />
        ))}
        <div className="flex flex-col text-center gap-1 shrink-0">
          {hasBothTypes ? (
            <button
              type="button"
              disabled
              className="bg-gray-300 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Plus size={15} /> Open account
            </button>
          ) : (
            <Link
              to="/deals"
              className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md transition-all duration-200"
            >
              <Plus size={15} />
              <span>Open account</span>
            </Link>
          )}
          {hasBothTypes && (
            <p className="text-[11px] text-gray-500">
              You have both account types.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
export default AccountControl;
