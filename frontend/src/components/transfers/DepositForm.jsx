import { useState } from "react";
import { money, accountLabel } from "@/lib/dealDisplay";
import { AlertCircle } from 'lucide-react'

import CustomDropdown2 from "@/components/ui/CustomDropdown2";
import AmountInput from "@/components/transfers/AmountInput";
import TransferSummary from "@/components/transfers/TransferSummary";

const DepositForm = ({ accounts, initial, onContinue, busy,error }) => {
  const [accountId, setAccountId] = useState( initial?.to?.account_id ?? accounts[0]?.account_id ?? "");
  const [amount, setAmount] = useState(initial ?  String(initial.amount) : "");
  const account = accounts.find((a) => a.account_id == accountId);
  const value = parseFloat(amount) || 0;
  const amountError =
    value > 0 && value < 0.5 ? "Minimum deposit is $0.50" : null;
  const canContinue = Boolean(account) && value >= 0.5 && !busy;

  const reset = () => {
    setAccountId(accounts?.[0].account_id ?? "");
    setAmount("");
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-gray-500 text-xs font-semibold  ">To Account</p>
        <CustomDropdown2
          options={accounts.map((a) => ({
            value: a.account_id,
            label: ` ${accountLabel(a)} - ${money(Number(a.balance))}`,
          }))}
          value={accountId}
          onChange={setAccountId}
          placeholder="Select an account"
        />
      </div>
      <AmountInput value={amount} onChange={setAmount} error={amountError} />

      <TransferSummary
        rows={[
          ["Card fee", "Free"],
          ["Arrives", "Instantly"],
        ]}
        total={["New balance", money(Number(account?.balance ?? 0) + value)]}
      />
      {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 flex gap-2 px-3.5 py-2 rounded-md">
            <AlertCircle size={15} />
            <p className="text-xs">
              {error}
            </p>
          </div>
        )}

      <div className="flex gap-2">
        <button
        type="button"
          onClick={reset}
          className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs px-3 py-2 cursor-pointer transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
        >
          Reset
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={() =>
            onContinue({ type: "deposit", to: account, amount: value })
          }
          className="flex-1 items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm text-white font-semibold rounded-md cursor-pointer transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500
                disabled:pointer-events-none disabled:bg-gray-400" 
        >
          Continue to payment
        </button>
      </div>
    </div>
  );
};
export default DepositForm;
