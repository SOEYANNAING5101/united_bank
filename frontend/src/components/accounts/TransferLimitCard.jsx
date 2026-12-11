import { useState } from "react";
import { SquarePen } from "lucide-react";
import { money } from "@/lib/dealDisplay";
import TransferLimitModal from "@/components/accounts/TransferLimitModal";

const UsageRow = ({ label, used, limit }) => {
  const pct = limit > 0 ? Math.min(100, (used / limit) *100) : 0;
  return (
    <div className="flex flex-col gap-2 px-6 py-4 md:py-5 border-t border-gray-300">
      <div className=" flex items-center justify-between">
        <span className="text-sm text-gray-900">{label}</span>
        <span className="text-sm text-gray-900 font-medium">
          {money(used)} of {money(limit)}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-blue-700"
          style={{ width: `${pct}%`, minWidth: used > 0 ? "6px" : "0" }}
        ></div>
      </div>
    </div>
  );
};
const TransferLimitCard = ({ account }) => {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <div className="h-full bg-white border border-gray-300 rounded-lg">
      {/* header */}
      <div className="px-6 py-5 flex items-center justify-between">
        <h2 className="text-gray-900 font-semibold text-sm md:text-base">
          Transfer Limits
        </h2>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="text-blue-700 hover:text-blue-800 text-xs flex items-center gap-1 shrink-0 cursor-pointer transition-all duration-200"
        >
          <SquarePen size={14} />
          Edit
        </button>
      </div>
      {/* Per transfer */}
      <div className="px-6 py-4 md:py-5 border-t border-gray-300 flex items-center justify-between">
        <span className="text-sm text-gray-900">Per Transfer</span>
        <span className="text-sm text-gray-900 font-medium">
          {money(account.txn_limit_per_transfer)}
        </span>
      </div>
      <UsageRow
        label="Today"
        used={Number(account.spent_today)}
        limit={Number(account.daily_transfer_limit)}
      />
      <UsageRow
        label="This month"
        used={Number(account.spent_this_month)}
        limit={Number(account.monthly_transfer_limit)}
      />

      {/* Transfer Modal */}
      {isEditing && (
        <TransferLimitModal
          onClose={() => setIsEditing(false)}
          account_id={account.account_id}
          account_type={account.account_type}
          account_number={account.account_number}
          perTransfer={account.txn_limit_per_transfer}
          dailyLimit={account.daily_transfer_limit}
          monthlyLimit={account.monthly_transfer_limit}
          total_today={account.spent_today}
          total_this_month={account.spent_this_month}
        />
      )}
    </div>
  );
};
export default TransferLimitCard;
