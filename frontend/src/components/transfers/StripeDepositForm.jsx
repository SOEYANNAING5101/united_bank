import {
  useStripe,
  useElements,
  PaymentElement,
} from "@stripe/react-stripe-js";
import { AlertCircle, Loader2, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { accountLabel, money } from "@/lib/dealDisplay";
const paymentElementOptions = {
  layout: {
    type: "accordion",
    defaultCollapsed: false,
    radios: "if_multiple",
    spacedAccordionItems: false,
  },
};
const StripeDepositForm = ({ account, amount, onBack, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage(null);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });
    if (error) {
      setErrorMessage(error.message);
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      onSuccess(paymentIntent);
    } else {
      setErrorMessage("Payment didn't complete. Please try again");
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
        <button
        disabled={isProcessing}
          onClick={onBack}
          className="text-gray-500 text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft size={18} />
          Change amount
        </button>
      
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full"
      >
        <p className="text-xs text-gray-500 font-semibold">Adding to</p>
        <div className=" mb-5 flex items-center justify-between">
          <p className="text-gray-900 text-sm font-semibold">
            {accountLabel(account)}
          </p>
          <p className="text-gray-900 text-lg font-semibold">{money(amount)}</p>
        </div>
        <div className="">
          <PaymentElement options={paymentElementOptions} />
        </div>

        {errorMessage && (
          <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 text-red-600 rounded-md text-xs mt-4">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 mt-4 border-t border-gray-200 py-4">
          <button
            type="submit"
            disabled={isProcessing || !stripe || !elements}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs md:text-sm rounded-md px-3 py-2 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Processing...
              </>
            ) : (
              `Pay ${money(amount)} `
            )}
          </button>
           <p className="text-[11px] text-gray-400 text-center leading-relaxed">
          Card details go straight to Stripe. Vouch never sees them.
        </p>
        </div>
      </form>
    </div>
  );
};
export default StripeDepositForm;
