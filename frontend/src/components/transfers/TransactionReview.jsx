import {
  ChevronLeft,
  CreditCard,
  Landmark,
  User,
  AlertCircle,
  ArrowDown,
} from "lucide-react";
import { money } from "@/lib/dealDisplay";

const ICONS = { account: CreditCard, person: User, bank: Landmark };
const TransactionReview = ({
  onBack,
  label,
  amount,
  from,
  to,
  lines,
  onConfirm,
  error,
  confirmLabel = "Confirm & send",
  footnote,
}) => {
  const FromIcon = ICONS[from.kind];
  const ToIcon = ICONS[to.kind];
  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={onBack}
        className="text-gray-500 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-all duration-200"
      >
        <ChevronLeft size={18} />
        Back to form
      </button>
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        <h1 className="text-center mt-2 text-gray-500 text-[11px] uppercase font-semibold">
          {label}
        </h1>
        <h2 className="text-center py-4 text-gray-900 text-2xl font-semibold mb-1">
          {money(amount)}
        </h2>
        {/* from - to */}
        <div className="py-6 flex flex-col gap-3 border-dashed border-b-2 border-gray-200">
          <div className="flex gap-3 items-center">
            <FromIcon size={18} className="text-gray-500" />
            <div>
              <label className="text-center mb-4 text-gray-400 text-[11px] uppercase font-semibold">
                From
              </label>
              <div className="flex gap-2 items-center justify-betweeen">
                <span className="text-gray-900 text-xs font-semibold">
                  {from.label}
                </span>
              </div>
            </div>
          </div>
          <div className="text-gray-400 pl-5">
            <ArrowDown size={15} />
          </div>

          <div className="flex gap-3 items-center">
            <ToIcon size={18} className="text-gray-500" />
            <div>
              <label className="text-center mb-4 text-gray-400 text-[11px] uppercase font-semibold">
                To
              </label>
              <div className="flex gap-2 items-center justify-between">
                <span className="text-gray-900 text-xs font-semibold">
                  {to.label}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Summary */}
        <div className="py-6 flex flex-col gap-2 border-dashed border-b-2 border-gray-200">
          {lines.map(([label, value]) => (
            <div
              key={label}
              className="flex gap-2 items-center justify-between"
            >
              <span className="text-center text-gray-500 text-xs ">
                {label}
              </span>
              <span className="text-center text-gray-900 text-xs font-semibold truncate">
                {value}
              </span>
            </div>
          ))}
        </div>
        {error && (
          <div className=" mt-4 bg-red-50 border border-red-200 text-red-600 flex gap-2 px-3.5 py-2 rounded-md">
            <AlertCircle size={15} />
            <p className="text-xs">
              {error}
            </p>
          </div>
        )}
        <div className="flex gap-2 mt-6 mb-2">
          <button
            onClick={onBack}
            className="w-full border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
          >
            Edit details
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="w-full flex items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm font-semibold text-white rounded-md cursor-pointer transition-all duration-200
                disabled:pointer-events-none disabled:bg-gray-400"
          >
            {confirmLabel}
          </button>
        </div>
        <p className="text-[11px] text-gray-400 text-center leading-relaxed mb-4">
          {footnote}
        </p>
      </div>
    </div>
  );
};
export default TransactionReview;
