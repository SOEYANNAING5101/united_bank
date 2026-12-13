import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import { useRecentTransactions } from "@/hooks/useRecentTransactions";
import { describe,TransactionRow } from "@/components/accounts/TransactionList";
import { sgDay, dayHeading, sgTime } from "@/lib/dates";
import { money } from "@/lib/dealDisplay";
const RecentActivity = () => {
  const tx = useRecentTransactions(5);
  const rows = tx.data ?? [];

  return (
    <div className="h-full flex flex-col border border-gray-300 bg-white rounded-lg px-6 py-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 uppercase font-semibold">
          Recent activity
        </span>
        <Link
          to="/transactions"
          className="text-sm text-blue-500 flex items-center gap-1 hover:text-blue-600 transition-all duration-200"
        >
          View all <MoveRight size={14} />
        </Link>
      </div>
      {tx.isPending ? (
        <div className="flex flex-col gap-3 mt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-10 rounded-md bg-gray-100 animate-pulse-slow"
            />
          ))}
        </div>
      ) : tx.isError ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 py-6">
          <span className="text-sm text-gray-500">
            Couldn't load recent activity
          </span>
          <button
            type="button"
            onClick={() => tx.refetch()}
            className="bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs text-white rounded-md cursor-pointer"
          >
            Try again
          </button>
        </div>
      ) : rows.length === 0 ? (
        <p className="flex-1 flex items-center justify-center py-6 text-sm text-gray-500">
          No transactions yet.
        </p>
      ) : (
        <div className="flex flex-col">
          {rows.map((t) => (
            <TransactionRow key={t.transaction_id} t={t} showDay className="py-3" />
          ))}
        </div>
      )}
    </div>
  );
};
export default RecentActivity;
