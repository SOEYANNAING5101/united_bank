import { useParams, Link } from "react-router-dom";
import {

  ChevronLeft,
  ArrowLeftRight,
  EllipsisVertical,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { money } from "@/lib/dealDisplay";
import { useAccount } from "@/hooks/useAccount";
import PageError from "@/components/ui/PageError";
import TransferLimitCard from "@/components/accounts/TransferLimitCard";
import ActivityCard from "@/components/accounts/ActivityCard";
import  ErrorState from "@/components/ui/ErrorState";

const TITLE = "Account details";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const AccountDetails = () => {
  const { account_id } = useParams();
  const {
    data: account,
    isPending,
    isError,
    error,
    refetch,
  } = useAccount(account_id);
  if (isPending) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        skeleton pagee will come
      </div>
    );
  }
  if (error?.status === 404) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2 ">
        <div className="flex flex-col w-full items-start gap-1 mb-2">
          <p className="md:text-2xl text-xl font-semibold">{TITLE}</p>
        </div>
        <ErrorState
        variant="notFound"
        title="We could not find your account in our record."
        message="The link may be old, or the account belongs to someone else. Your money is safe."
        primary={{ label: "Back to accounts", to:"/account-control" }}
        secondary={{ label: "Back to dashboard", to: "/dashboard" }}
      />
      </div>
    );
  }
  if (isError) {
    return (
      <PageError
        title={TITLE}
        heading="Error loading the account details. Please try again."
        onRetry={() => refetch()}
      />
    );
  }
  const opened = new Date(account.created_at).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const isActive = account.status === "ACTIVE";

  return (
    <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-4">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between gap-2 ">
        <Link
          className="text-gray-500 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-all duration-200"
          to="/account-control"
        >
          <ChevronLeft size={18} />
          Back to accounts
        </Link>
        <div className="flex justify-center items-center gap-1 shrink-0">
          <Link
            to="/transfer"
            className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md transition-all duration-200"
          >
            <ArrowLeftRight size={15} />
            <span>Move money</span>
          </Link>
          {/* setting button in the future  */}
          <button className="px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-md cursor-pointer transition-all duration-200">
            <EllipsisVertical size={15} />
          </button>
        </div>
      </div>
      {/* Balance card & transfer limit */}
      <div className="grid grid-cols-1 md:grid-cols-9 gap-4">
        <div className="md:col-span-4 px-6 py-5 rounded-lg bg-slate-900">
          <div className="flex gap-4 items-center justify-between">
            <span className="text-xs text-slate-400 uppercase font-semibold">
              {cap(account.account_type)} Account
            </span>
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${
                isActive
                  ? "text-emerald-500 border-emerald-500"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              {account.status}
            </span>
          </div>

          <p className="mt-2 md:mt-4 text-white font-semibold tracking-wide leading-none text-xl md:text-4xl">
            {money(account.balance)}
          </p>
          <div className="flex items-center gap-6 mt-4 mb-2 md:mt-7 md:mb-10">
            <div className="flex flex-col gap-1 items-start">
              <span className="text-[11px] md:text-xs text-slate-400">
                Number
              </span>
              <span className="text-white font-medium text-xs">
                ...{account.account_number.slice(-4)}
              </span>
            </div>
            <div className="flex flex-col gap-1 items-start">
              <span className="text-[11px] md:text-xs text-slate-400">
                Opened
              </span>
              <span className="text-white font-medium text-xs ">
                {opened}
              </span>
            </div>
          </div>
          <div className="border-t border-slate-500 w-full mt-2 pt-2 flex justify-between">
            <div className="flex flex-col gap-1 items-start">
              <span className="text-[11px] md:text-xs text-slate-400">
                In this month
              </span>
              <span className="text-white font-medium text-xs md:text-sm">
                + {money(account.in_this_month)}
              </span>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <span className="text-[11px] md:text-xs text-slate-400">
                Out this month
              </span>
              <span className="text-white font-medium text-xs md:text-sm">
                - {money(account.out_this_month)}
              </span>
            </div>
          </div>
        </div>
        <div className="md:col-span-5">
          <TransferLimitCard account={account} />
        </div>
      </div>

      {/* Activity card (Monthly Balance chart & Transaction) */}
      <ActivityCard key={account.account_id} account={account} />
    </div>
  );
};
export default AccountDetails;
