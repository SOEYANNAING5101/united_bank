import { useState } from "react";
import { ChevronLeft, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAccounts } from "@/hooks/useAccounts";
import { useOpenAccount } from "@/hooks/useOpenAccount";
import PageError from "@/components/ui/PageError";
const OPTIONS = [
  {
    type: "checking",
    title: "Checking",
    desc: "Day-to-day money. Use it to fund deals and receive payouts.",
  },
  {
    type: "saving",
    title: "Saving",
    desc: "Keep money aside from your day-to-day balance.",
  },
];

const LIMITS = [
  ["$5,000", "per transfer"],
  ["$10,000", "per day"],
  ["$20,000", "per month"],
];

const OpenNewAccount = () => {
  const navigate = useNavigate();
  const { data: accounts = [], isLoading, isError, refetch } = useAccounts();
  const open = useOpenAccount();
  const [selected, setSelected] = useState(null);

  const owned = accounts.map((a) => a.account_type);
  const available = OPTIONS.filter((o) => !owned.includes(o.type));
  const choice = selected ?? available[0]?.type ?? null;

  const submit = () => {
    if (!choice) return null;
    open.mutate(choice, {
      onSuccess: (data) =>
        navigate(`/account-details/history/${data.account.account_id}`),
    });
  };
  if (isError) {
    return (
      <PageError
        title="Open an account"
        heading="We couldn't load your accounts"
        onRetry={() => refetch()}
      />
    );
  }
  return (
    <div className="w-full max-w-4xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-6">
      <Link
        className="text-gray-500 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-all duration-200"
        to="/account-control"
      >
        <ChevronLeft size={18} />
        Back to accounts
      </Link>
      <div className="flex flex-col gap-1">
        <p className="md:text-2xl text-xl font-semibold">Open an account</p>
        <p className="text-gray-500 text-[11px] leading-relaxed">
          You can hold one of each type. Both work the same for deals.
        </p>
      </div>
      {isLoading ? (
        <div className="mt-6 flex flex-col gap-3">
          <div className="h-24 rounded-lg bg-gray-200 animate-pulse-slow" />
          <div className="h-24 rounded-lg bg-gray-200 animate-pulse-slow" />
        </div>
      ) : available.length === 0 ? (
        <div className="mt-6 bg-white border border-gray-300 rounded-lg px-6 py-8 text-center">
          <p className="text-sm font-semibold text-gray-900">
            You have both account types.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            There's nothing more to open right now.
          </p>
          <Link
            to="/account-control"
            className="mt-5 inline-flex items-center justify-center min-h-10 px-4 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-md"
          >
            Back to accounts
          </Link>
        </div>
      ) : (
        <>
          <div
            role="radiogroup"
            aria-label="Account type"
            className="flex flex-col gap-4"
          >
            {OPTIONS.map((o) => {
              const isOwned = owned.includes(o.type);
              const isOn = choice === o.type;
              return (
                <button
                  key={o.type}
                  type="button"
                  role="radio"
                  aria-checked={isOn}
                  disabled={isOwned}
                  onClick={() => setSelected(o.type)}
                  className={`flex items-center justify-between text-left px-6 py-5 border rounded-lg ${
                    isOwned
                      ? "bg-gray-50 border-gray-200 cursor-not-allowed"
                      : isOn
                        ? "border-blue-700 bg-white cursor-pointer"
                        : "border-gray-300 bg-white cursor-pointer"
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={` text-sm md:text-base font-semibold leading-relaxed  ${
                        isOwned ? "text-gray-500" : "text-gray-900"
                      }`}
                    >
                      {o.title}
                    </p>
                    <p
                      className={` text-xs leading-relaxed  ${
                        isOwned ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {o.desc}
                    </p>
                  </div>
                  {isOwned ? (
                    <span className="text-gray-400 text-xs">
                      Already opened
                    </span>
                  ) : isOn ? (
                    <div className="bg-blue-700 w-5 h-5 shrink-0 flex items-center justify-center rounded-full ">
                      <Check size={12} className="text-white" />
                    </div>
                  ) : (
                    <div className="border border-gray-300 w-5 h-5 shrink-0 flex items-center justify-center rounded-full "></div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="bg-white border border-gray-300 px-6 py-5 rounded-lg">
            <h2 className="text-gray-500 font-semibold text-xs uppercase">
              Starting limits
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-4">
              {LIMITS.map(([value, label]) => (
                <div key={label}>
                  <p className="text-base md:text-lg font-bold text-gray-900 tabular-nums">
                    {value}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-400">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-400">
              You can change these any time from the account page.
            </p>
          </div>
          {open.isError && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {open.error.message}
            </p>
          )}
          <button
            type="button"
            onClick={submit}
            disabled={!choice || open.isPending}
            className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm font-semibold text-white rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer transition-all duration-200"
          >
            {open.isPending ? "Opening…" : `Open ${choice} account`}
          </button>
        </>
      )}
    </div>
  );
};

export default OpenNewAccount;
