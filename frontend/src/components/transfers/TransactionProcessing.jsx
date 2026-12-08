import { CreditCard, User, Landmark } from "lucide-react";
import { money } from "@/lib/dealDisplay";
const ICONS = { account: CreditCard, person: User, bank: Landmark };
const Node = ({ kind, name, last4, live }) => {
  const Icon = ICONS[kind];
  return (
    <div className="w-20 shrink-0 text-center flex flex-col items-center">
      <div
        className={`w-13 h-13 rounded-lg flex items-center justify-center ${
          live ? "bg-slate-900 text-white" : " bg-slate-50 text-gray-900"
        }`}
      >
        <Icon size={22} strokeWidth={1.7} />
      </div>
      <p className="mt-2 text-gray-900 text-xs font-semibold">{name}</p>
      {last4 && <p className="text-gray-900 text-xs">...{last4}</p>}
    </div>
  );
};
const TransactionProcessing = ({ amount, from, to, label}) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        <h1 className="text-center mt-2 text-gray-500 text-[11px] uppercase font-semibold">
          {label}
        </h1>
        <h2 className="text-center py-4 text-gray-900 text-2xl font-semibold mb-1">
          {money(amount)}
        </h2>
        <div className="mt-9 flex items-start">
          <Node live {...from} />
          <div className="relative flex-1 h-13">
            <div className="absolute top-[25px] inset-x-0 border-t-2 border-dashed border-slate-200" />
            <div className="absolute top-[25px] left-0 h-0.5 w-[58%] rounded-sm bg-blue-600 animate-transfer-grow" />
            <div className="absolute top-[17px] left-[58%] w-[18px] h-[18px] -ml-[9px] rounded-full bg-blue-600 border-[3px] border-white shadow-[0_0_0_4px_rgba(37,99,235,0.14)] animate-transfer-travel" />
          </div>

          <Node {...to} />
        </div>
        <div className="mt-9 text-center">
          <p className="text-gray-700 text-xs">Moving funds...</p>
          <p className="text-gray-400 text-[11px]">This takes a few seconds. Don't close this tab.</p>
        </div>
      </div>
    </div>
  );
};

export default TransactionProcessing;
