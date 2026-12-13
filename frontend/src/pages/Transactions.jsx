import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { usePageState } from "@/hooks/usePageState";
import ActivityCard from "@/components/accounts/ActivityCard";
import SetupChecklist from "@/components/ui/SetupCheckList";
import PageError from "@/components/ui/PageError";

const TITLE = "Transactions";
const SUBTITLE = "Every payment in and out of your accounts.";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const Transactions = () => {
  const { state, accounts, retry } = usePageState();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("all");
  if (state === "LOADING") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-4">
        <div className="w-40 h-7 rounded bg-gray-200 animate-pulse-slow" />
        <div className="w-72 h-9 rounded bg-gray-200 animate-pulse-slow" />
        <div className="h-96 rounded-lg bg-gray-200 animate-pulse-slow" />
      </div>
    );
  }
  if (state === "ERROR") {
    return (
      <PageError
        title={TITLE}
        subtitle={SUBTITLE}
        heading="We couldn't load your transactions"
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
            Verify your profile to see your transactions.
          </p>
        </div>
        <SetupChecklist
          currentStep={2}
          onAction={() => navigate("/onboarding-form")}
        />
      </div>
    );
  }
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
  const oldest = accounts.reduce(
    (min, a) => (a.created_at < min ? a.created_at : min),
    accounts[0].created_at,
  );
  const account =
  (selected !== "all" && accounts.find((a) => a.account_id === selected)) ||
  { account_id: "all", created_at: oldest };
  const chip = (on) =>
    `inline-flex items-center gap-2 h-9 px-3.5 rounded-full border text-sm transition-colors cursor-pointer ${
      on
        ? "border-blue-700 bg-blue-50 text-blue-700 font-semibold"
        : "border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50"
    }`;

  return (
    <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
      <Link
        className="w-fit text-gray-500 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-all duration-200"
        to="/dashboard"
      >
        <ChevronLeft size={18} />
        Back to dashboard
      </Link>
      <div className="flex flex-col gap-1">
        <p className="md:text-2xl text-xl font-semibold">{TITLE}</p>
        <p className="text-gray-500 text-xs md:text-sm ">{SUBTITLE}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={chip(selected === "all")}
        >
          All accounts
        </button>
        {accounts.map((a) => (
          <button
            key={a.account_id}
            type="button"
            onClick={() => setSelected(a.account_id)}
            className={chip(selected === a.account_id)}
          >
            {cap(a.account_type)}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <ActivityCard key={account.account_id} account={account} />
      </div>
    </div>
  );
};
export default Transactions;
