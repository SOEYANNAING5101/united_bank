import { Landmark, Loader2 } from "lucide-react";
import TransferFormSkeleton from "@/components/skeleton/TransferFormSkeleton";

const WithdrawSkeleton = () => {
  return (
    <div className="flex flex-col gap-4">
      <div role='status' className="border border-gray-300 w-full bg-gray-50 text-gray-500 rounded-md flex items-center px-3.5 py-3 gap-2">
        <div className="bg-white shrink-0 flex items-center justify-center w-10 h-10 border border-gray-300 rounded-full">
          <Landmark size={18} strokeWidth={1.8} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 text-sm font-semibold">
            Checking your linked bank
          </p>
          <p className="text-gray-500 text-[11px] md:text-xs">
            Asking Stripe whether your bank is ready for payouts.
          </p>
        </div>
        <Loader2
          size={18}
          className="text-blue-700 shrink-0 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      </div>
      <TransferFormSkeleton />
    </div>
  );
};
export default WithdrawSkeleton;
