import { Link } from "react-router-dom";
import { money } from "@/lib/dealDisplay";
import { ChevronRight } from "lucide-react";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const LIMIT = ({ label, value }) => (
  <div className="flex  items-center justify-between gap-2">
    <span className="text-xs text-gray-500 tracking wider uppercase">
      {label}
    </span>
    <span className="text-sm text-gray-900 font-medium">
      {money(Number(value))}
    </span>
  </div>
);
const AccountsCard = ({ account }) => {
  return (
    <div className="bg-white border border-gray-300 rounded-lg ">
      <div className="flex items-center justify-between gap-2 px-6 py-5">
        <div className="flex flex-col min-w-0 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-900 font-semibold">
              {cap(account.account_type)}
            </span>
            <span
              className={`text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded border ${
                account.status === "ACTIVE"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              {account.status}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            ...{account.account_number.slice(-4)}
          </span>
        </div>
        <div className="flex flex-col gap-2 text-right">
          <span className="text-xs text-gray-500">Available</span>
          <span className=" text-sm text-gray-900 font-medium">
            {money(account.balance)}
          </span>
        </div>
      </div>
      {/* Transfer Limit */}
      <div className="flex flex-col gap-3 px-6 py-5 border-t border-b border-dashed border-gray-300 ">
        <span className="text-xs text-gray-500 font-semibold tracking wider uppercase">
          Transfer limits
        </span>
        <div className="flex flex-col gap-2">
          <LIMIT label="Per Transfer" value={account.txn_limit_per_transfer} />
          <LIMIT label="Daily" value={account.daily_transfer_limit} />
          <LIMIT label="Monthly" value={account.monthly_transfer_limit} />
        </div>
      </div>
      {/* View Transactions  */}
      <Link
        to={`/account-details/history/${account.account_id}`}
        className="px-6 py-5 flex items-center justify-between gap-2 hover:bg-gray-50 "
      >
        <span className="text-blue-700 text-base font-medium">
          View details
        </span>
        <ChevronRight size={20} aria-hidden="true" />
      </Link>
    </div>
  );
};
export default AccountsCard;
