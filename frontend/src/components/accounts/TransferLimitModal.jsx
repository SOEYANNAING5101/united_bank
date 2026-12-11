import { X, CircleAlert } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useUpdateLimit } from "@/hooks/useUpdateLimit";
import { money } from "@/lib/dealDisplay";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const TransferLimitModal = ({
  onClose,
  account_id,
  account_type,
  account_number,
  perTransfer,
  dailyLimit,
  monthlyLimit,
  total_today,
  total_this_month,
}) => {
  const update = useUpdateLimit(account_id);
  const perTransferInputRef = useRef(null);
  const dailyInputRef = useRef(null);
  const monthlyInputRef = useRef(null);

  const [editPerTransfer, setEditPerTransfer] = useState(perTransfer);
  const [editDailyLimit, setEditDailyLimit] = useState(dailyLimit);
  const [editMonthlyLimit, setEditMonthlyLimit] = useState(monthlyLimit);
  const [error, setError] = useState(null);

  const handleSaveChanges = () => {
    setError(null);
    const perTxn = Number(editPerTransfer);
    const daily = Number(editDailyLimit);
    const monthly = Number(editMonthlyLimit);

    const hasChanges =
      Number(editPerTransfer) != Number(perTransfer) ||
      Number(editDailyLimit) != Number(dailyLimit) ||
      Number(editMonthlyLimit) != Number(monthlyLimit);

    if (perTxn <= 0 || daily <= 0 || monthly <= 0) {
      setError("INVALID_AMOUNT");
      return;
    }
    if (perTxn > daily) {
      setError("PER_TRANSFER_EXCEEDS_DAILY");
      return;
    }
    if (daily > monthly) {
      setError("DAILY_EXCEEDS_MONTHLY");
      return;
    }
    if (!hasChanges) {
      onClose();
      return;
    }
    update.mutate(
      {
        txn_limit_per_transfer: Number(editPerTransfer),
        daily_transfer_limit: Number(editDailyLimit),
        monthly_transfer_limit: Number(editMonthlyLimit),
      },
      {
        onSuccess: () => {
          toast.success("Transfer Limits updated successfully!");
          onClose();
        },
        onError: (err) => setError(err.message),
      },
    );
  };
  // Error message text
  const getErrorMessage = () => {
    if (error === "INVALID_AMOUNT")
      return "All limits must be greater than $0.00.";
    if (error === "PER_TRANSFER_EXCEEDS_DAILY")
      return "Per-Transfer limit cannot be higher than the Daily limit.";
    if (error === "DAILY_EXCEEDS_MONTHLY")
      return "Daily limit cannot exceed the Monthly limit.";
    if (error === "BACKEND_ERROR" || error === "SERVER_ERROR")
      return "Something went wrong on our end. Please try again.";

    return error; // Fallback just in case
  };

  return (
    <div className="md:p-0 p-4 z-60 bg-black/40 fixed inset-0 flex items-center justify-center overflow-y-scroll">
      <div className="bg-white w-full max-w-[500px] rounded-md shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex flex-col gap-1">
            <span className="text-gray-800 md:text-lg font-bold">
              Edit transfer limits
            </span>
            <span className="text-gray-400 text-xs">
              {cap(account_type)} ...{account_number.slice(-4)}
            </span>
          </div>
          <button
            className="mt-2 p-3 right-3 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors z-10 cursor-pointer"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        {/* Body */}
        <div className="p-4 border-b border-t border-gray-200">
          {/* Per Transfer */}
          <div className="mb-4">
            <label className="text-gray-500 text-xs font-semibold">
              PER TRANSFER LIMIT
            </label>
            <div
              onClick={() => perTransferInputRef.current?.focus()}
              className={`flex gap-2 w-full bg-white text-gray-500 rounded-md text-xs p-2 focus:outline-none  focus-within:border-blue-700 focus:ring-1 focus:ring-gray-500 transition-colors duration-200 ${
                error === "INVALID_AMOUNT" ||
                error === "PER_TRANSFER_EXCEEDS_DAILY"
                  ? "border border-red-300"
                  : "border border-gray-300"
              }`}
            >
              <span
                onClick={() => perTransferInputRef.current?.focus()}
                className="text-xs text-gray-500 mr-1 font-semibold"
              >
                $
              </span>
              <input
                type="number"
                className="text-xs outline-none focus:outline-none focus:ring-0 w-full bg-transparent text-gray-800 font-semibold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                ref={perTransferInputRef}
                onChange={(e) => {
                  setEditPerTransfer(e.target.value);
                  setError(null);
                }}
                value={editPerTransfer}
              ></input>
            </div>
            <span className="text-gray-400 text-[10px]">
              Cannot be more than the daily limit.
            </span>
          </div>
          {/* Daily limit */}
          <div className="mb-4">
            <label className="text-gray-500 text-xs font-semibold">
              Daily Limit
            </label>
            <div
              onClick={() => dailyInputRef.current?.focus()}
              className={`flex gap-2 w-full bg-white text-gray-500 rounded-md text-xs p-2 focus:outline-none  focus-within:border-blue-700 focus:ring-1 focus:ring-gray-500 transition-colors duration-200 ${
                error === "INVALID_AMOUNT" ||
                error === "PER_TRANSFER_EXCEEDS_DAILY" ||
                error === "DAILY_EXCEEDS_MONTHLY"
                  ? "border border-red-300"
                  : "border border-gray-300"
              }`}
            >
              <span
                onClick={() => dailyInputRef.current?.focus()}
                className="text-xs text-gray-500 mr-1 font-semibold"
              >
                $
              </span>
              <input
                type="number"
                className="text-xs outline-none focus:outline-none focus:ring-0 w-full bg-transparent text-gray-800 font-semibold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                ref={dailyInputRef}
                onChange={(e) => {
                  setEditDailyLimit(e.target.value);
                  setError(null);
                }}
                value={editDailyLimit}
              ></input>
            </div>
            <span className="text-gray-500 text-[10px]">
              Currently spent today:{" "}
            </span>
            <span className="text-gray-900 text-xs">
              {money(total_today)}/{money(dailyLimit)}
            </span>
          </div>
          <div className="mb-4">
            <label className="text-gray-500 text-xs font-semibold">
              Monthly Limit
            </label>
            <div
              onClick={() => monthlyInputRef.current?.focus()}
              className={`flex gap-2 w-full bg-white text-gray-500 rounded-md text-xs p-2 focus:outline-none  focus-within:border-blue-700 focus:ring-1 focus:ring-gray-500 transition-colors duration-200 ${
                error === "INVALID_AMOUNT" || error === "DAILY_EXCEEDS_MONTHLY"
                  ? "border border-red-300"
                  : "border border-gray-300"
              }`}
            >
              <span
                onClick={() => monthlyInputRef.current?.focus()}
                className="text-xs text-gray-500 mr-1 font-semibold"
              >
                $
              </span>
              <input
                type="number"
                className="text-xs outline-none focus:outline-none focus:ring-0 w-full bg-transparent text-gray-800 font-semibold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                ref={monthlyInputRef}
                onChange={(e) => {
                  setEditMonthlyLimit(e.target.value);
                  setError(null);
                }}
                value={editMonthlyLimit}
              ></input>
            </div>
            <span className="text-gray-500 text-[10px]">
              Currently spent this month:{" "}
            </span>
            <span className="text-gray-900 text-xs">
              {money(total_this_month)}/{money(monthlyLimit)}
            </span>
          </div>
          {/* Text */}
          <div className="flex gap-2 mt-4 border border-gray-300 w-full bg-gray-50 rounded-md px-3.5 py-3">
            <CircleAlert size={25} className="text-gray-500" />
            <span className="text-gray-500 text-[11px] leading-relaxed ">
              Each limit has to fit inside the next one up: per transfer can't
              exceed your daily limit, and daily can't exceed monthly. Changes
              take effect immediately.
            </span>
          </div>
          {error && (
            <p className="text-red-600 text-xs mt-4">{getErrorMessage()}</p>
          )}
        </div>

        {/* button */}
        <div className="p-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={update.isPending}
            className="bg-white hover:bg-gray-50 px-3 py-2 text-gray-500 border border-gray-300 rounded-md text-xs cursor-pointer transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveChanges}
            disabled={update.isPending}
            className={`bg-blue-700 px-3 py-2 text-xs text-white font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500  ${
              update.isPending
                ? "opacity-80 cursor-not-allowed "
                : "hover:bg-blue-800  cursor-pointer"
            }`}
          >
            {update.isPending ? (
              <div className="flex gap-1 justify-center items-center h-5">
                <div
                  className="bg-white w-2 h-2 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                ></div>
                <div
                  className="bg-white w-2 h-2 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="bg-white w-2 h-2 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
export default TransferLimitModal;
