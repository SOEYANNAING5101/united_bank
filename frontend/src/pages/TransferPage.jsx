import { usePageState } from "@/hooks/usePageState";
import { useNavigate, useSearchParams } from "react-router-dom";
import TransferPageSkeleton from "@/components/skeleton/TransferPageSkeleton";
import SetupChecklist from "@/components/ui/SetupCheckList";
import TransferTabs, { TABS } from "@/components/transfers/TransferTabs";
import DepositForm from '@/components/transfers/DepositForm'
const TransferPage = () => {
  const { state, accounts, error, retry } = usePageState();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("tab");
  const tab = TABS.some((t) => t.key === requested) ? requested : "deposit";
  const setTab = (key) => setSearchParams({ tab: key }, { replace: true });

  if (state === "LOADING") {
    return <TransferPageSkeleton />;
  }
  //   state === "EMPTY"
  if (state === "EMPTY") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-4">
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="text-lg font-semibold text-gray-900">Transfers</p>
          <p className="text-gray-500 text-sm">Couldn't load your accounts.</p>
        </div>
        <div className="rounded-lg border border-gray-300 bg-white px-6 py-5 flex items-center justify-between gap-4">
          <span className="text-sm text-gray-600">
            {error?.message || "Something went wrong."}
          </span>
          <button
            onClick={() => retry()}
            className="shrink-0 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-md px-3 py-2 cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  // state === "UNVERIFIED"
  if (state === "UNVERIFIED") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="md:text-2xl text-xl font-semibold">Transfer</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Verify your profile to start moving money.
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
          <p className="md:text-2xl text-xl font-semibold">Transfer</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Open an account to start moving money.
          </p>
        </div>
        <SetupChecklist
          currentStep={3}
          onAction={() => navigate("/open-account")}
        />
      </div>
    );
  }
  return (
    <div className="w-full max-w-[640px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <p className="md:text-2xl text-xl font-semibold">Transfer</p>
        <p className="text-gray-500 text-xs md:text-sm ">
          Add funds, send to someone, shift between your accounts, or cash out.
        </p>
      </div>
      <TransferTabs active={tab} onChange={setTab} />
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        {tab === "deposit" && (
          <DepositForm accounts={accounts}/>
        )}
        {tab === "pay" && <p className="text-sm text-gray-400">Pay form</p>}
        {tab === "move" && <p className="text-sm text-gray-400">Move form</p>}
        {tab === "withdraw" && (
          <p className="text-sm text-gray-400">Withdraw form</p>
        )}
      </div>
    </div>
  );
};
export default TransferPage;
