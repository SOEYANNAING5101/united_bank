import { useState } from "react";
import { money } from "@/lib/dealDisplay";

import CustomDropdown2 from "@/components/ui/CustomDropdown2";
import AmountInput from "@/components/transfers/AmountInput";
import TransferSummary from "@/components/transfers/TransferSummary";
const DepositForm = ({ accounts }) => {
  const [accountId, setAccountId] = useState(accounts?.[0].account_id ?? "");
  const [amount, setAmount] = useState("");
  const account = accounts.find((a) => a.account_id == accountId);
  const value = parseFloat(amount) || 0;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const accountLabel = (a) =>
    `${cap(a.account_type)}...${a.account_number.slice(-4)} - ${money(Number(a.balance))}`;
  const reset =() =>{
    setAccountId(accounts?.[0].account_id ?? "");
    setAmount("")
  }
  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex flex-col gap-1">
        <p className="text-gray-500 text-xs font-semibold  ">To Account</p>
        <CustomDropdown2
          options={accounts.map((a) => ({
            value: a.account_id,
            label: accountLabel(a),
          }))}
          value={accountId}
          onChange={setAccountId}
          placeholder="Select an account"
        />
      </div>
      <AmountInput value={amount} onChange={setAmount} />

      <TransferSummary
        rows={[
          ["Card fee", "Free"],
          ["Arrives", "Instantly"],
        ]}
        total={["New balance", money(Number(account?.balance ?? 0) + value)]}
      />
      <div className="flex gap-2">
              <button
                onClick={reset}
                className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
              >
                Reset
              </button>
              <button
                type="button"

                className="flex-1 items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm font-semibold text-white rounded-md cursor-pointer transition-all duration-200
                disabled:pointer-events-none disabled:bg-gray-400"
              >
                Pay
              </button>
            </div>
    </div>
  );
};
export default DepositForm;
