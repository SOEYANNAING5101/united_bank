import { useState } from "react";
import { ChevronLeft, ChevronRight, GlobeX } from "lucide-react";
import { sgMonth, shiftMonth, monthLabel } from "@/lib/dates";
import { useBalanceChart } from "@/hooks/useBalanceChart";
import BalanceChart from "@/components/accounts/BalanceChart";
import TransactionList from "@/components/accounts/TransactionList";

const ActivityCard = ({ account }) => {
  const thisMonth = sgMonth();
  const firstMonth = sgMonth(account.created_at);
  const [month, setMonth] = useState(thisMonth);

  const chartData = useBalanceChart(account.account_id, month);
  const netByDay = Object.fromEntries(
    (chartData.data ?? []).map((p) => [p.date, p.net]),
  );
  const canGoBack = month > firstMonth;
  const canGoForward = month < thisMonth;
  return (
    <div className="border border-gray-300 bg-white rounded-lg ">
      {/* Header & Month Switch Button */}
      <div className="px-6 py-5 flex items-center justify-between gap-4">
        <h2 className="text-gray-900  font-bold">Activity</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => {
              setMonth(shiftMonth(month, -1));
            }}
            disabled={!canGoBack}
            className="flex items-center justify-center border border-gray-300 rounded-md w-8 h-8 shrink-0 text-gray-500 hover:bg-gray-50 cursor-pointer transition-all duration-200 disabled:text-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="text-gray-900 text-xs md:text-sm font-semibold transition-all duration-200">
            {monthLabel(month)}
          </span>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => {
              setMonth(shiftMonth(month, 1));
            }}
            disabled={!canGoForward}
            className="flex items-center justify-center border border-gray-300 rounded-md w-8 h-8 shrink-0 text-gray-500 hover:bg-gray-50 cursor-pointer transition-all duration-200 disabled:text-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      {/* Chart */}
      <div className="px-6 pb-6">
        <p className="text-[11px] text-gray-500 mb-2">
          Balance, end of each day
        </p>
        {chartData.isPending ? (
          <div className="h-44 rounded-md bg-gray-100 animate-pulse-slow"></div>
        ) : chartData.isError ? (
          <div className="h-44 rounded-md bg-gray-100 flex flex-col gap-3 items-center justify-center">
            <GlobeX size={40} strokeWidth={1.6} className="text-gray-400" />

            <span className="text-sm text-gray-500">
              Couldn't load the chart
            </span>
            <button
              type="button"
              onClick={() => chartData.refetch()}
              className="flex items-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs  text-white rounded-md cursor-pointer transition-all duration-200"
            >
              Try again
            </button>
          </div>
        ) : (
          <BalanceChart data={chartData.data} />
        )}
      </div>
      <TransactionList
        account_id={account.account_id}
        month={month}
        netByDay={netByDay}
      />
    </div>
  );
};
export default ActivityCard;
