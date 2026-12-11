import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { money } from "@/lib/dealDisplay";

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const AccountsTable = ({ accounts }) => {
  return (
    <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
      <div className="grid grid-cols-12 py-5 bg-gray-100 border-b border-gray-300 gap-4">
        <span className="col-span-4 px-6 text-xs text-gray-500 font-semibold tracking-wider uppercase ">
          Account
        </span>
        <span className="col-span-2 px-6 text-xs text-gray-500 font-semibold tracking-wider uppercase ">
          Per Transfer Limit
        </span>
        <span className="col-span-2 px-6 text-xs text-gray-500 font-semibold tracking-wider uppercase ">
          Daily limit
        </span>
        <span className="col-span-2 px-6 text-xs text-gray-500 font-semibold tracking-wider uppercase">
          Monthly limit
        </span>
        <span className="col-span-2 px-6 text-xs text-gray-500 font-semibold tracking-wider uppercase text-right">
          balance
        </span>
      </div>
      {accounts.map((a,i) => (
        <Link
          className={`grid grid-cols-12 items-center gap-4 py-5 hover:bg-gray-50 transition-all duration-200 ${
            i<accounts.length-1 ? "border-b border-gray-300 " : ""
          }`}
          key={a.account_id}
           to={`/account-details/history/${a.account_id}`}
        >
          <div className="col-span-4 min-w-0 px-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-900 font-semibold">
                {cap(a.account_type)}
              </span>
              <span
                className={`text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded border ${
                  a.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-amber-50 text-amber-700 border-amber-200"
                }`}
              >
                {a.status}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              ...{a.account_number.slice(-4)}
            </span>
          </div>
          <span className="col-span-2  text-xs text-gray-700 px-6  tabular-nums ">
            {money(Number(a.txn_limit_per_transfer))}
          </span>
          <span className="col-span-2  text-xs text-gray-700 px-6 tabular-nums ">
            {money(Number(a.daily_transfer_limit))}
          </span>
          <span className="col-span-2  text-xs text-gray-700 px-6  tabular-nums ">
            {money(Number(a.monthly_transfer_limit))}
          </span>
          <div className="col-span-2 flex gap-1 items-center px-6 justify-end ">
            <span className=" text-base text-gray-700 font-semibold tracking wider uppercase ">
              {money(a.balance)}
            </span>
            <ChevronRight size={16} className="text-gray-500" />
          </div>
        </Link>
      ))}
    </div>
  );
};
export default AccountsTable;
